# Bharat Volt — E-commerce Platform Design

Date: 2026-12-08 · Status: draft for approval

## 1. Intent

Bharat Volt is a home-appliance seller in Jaipur (kitchen chimneys, RO purifiers, coolers, geysers, fans, lighting). Today the site is a showroom brochure: the storefront reads a hardcoded file, the database layer exists but is mostly unused, and the UI looks generated.

The goal is a real single-seller online store for all of India:

- customers browse, add to cart, pay, track delivery, review after delivery, and get recommendations
- the store runs coupons, discounts and seasonal sales
- every product shows its price history over 3, 6 and 12 months, so shoppers can see past price rises and peak periods
- one admin panel controls everything, from a single stock count up to site-wide settings
- the same stock is also sold on Amazon and Flipkart, synced by hand at first, by API later
- a new, deliberate design on shadcn/ui with purposeful animation

## 2. Goals, non-goals, anti-goals

**Goals**
- Storefront, cart, checkout and admin all read and write the Postgres database. No hardcoded catalog.
- Exact money everywhere. Totals, GST, coupons and refunds never drift by a paisa.
- One true stock count per product across the website, Amazon and Flipkart.
- Every price change is recorded, so price history is real data.
- Every outside service (Razorpay, courier, email, marketplaces) sits behind an adapter with a manual mode, so the store works before API access exists.
- Admin can change business settings without a deploy.

**Non-goals (this version)**
- Multiple sellers or warehouses (marketplace model)
- Selling outside India, other currencies
- A separate backend service; NestJS or Java
- Redis or any other new infrastructure
- Machine-learning recommendations
- Native mobile apps

**Anti-goals: failures even if it "works"**
- Selling a unit that is already gone on another channel (overselling)
- A customer charged twice, or charged but without an order
- Claims the business cannot back, e.g. same-day delivery shown to a Delhi pincode
- Secrets or customer data in logs, error responses or the admin settings table

## 3. Constraints

- **Stack:** Next.js 16.5 (App Router) is both frontend and backend. TypeScript only. This is a personal project; nothing from other (Java) projects applies.
- **Next.js 16.5 has breaking changes.** Read `node_modules/next/dist/docs/` before using any API (notably `after`, `use cache`, `cacheTag`, `cacheLife`, route handlers, `proxy`).
- **Local dev:** Smart App Control blocks native binaries, so `next dev --webpack` and pure-JS libraries only. No argon2, no bcrypt native builds.
- **Hosting:** Vercel for the app. **Database:** Postgres 17 in local Docker for now (`docker-compose.yml` in the repo). **Open item before launch:** a hosted Postgres (Vercel Storage / Neon) because Vercel cannot reach a local database.
- **No Redis.** Rate limits, idempotency and job queue live in Postgres.
- **Payments:** Razorpay (already partly integrated). **Couriers:** Delhivery and others, preferably through an aggregator (Shiprocket).
- **Business rule:** same-day delivery and free installation apply only to Jaipur pincodes. Free shipping on prepaid orders applies India-wide.

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **A (chosen)** | Grow the existing Next.js app into a modular monolith; Next serves storefront, admin and API | Keeps ~30 existing routes, Razorpay flow and Prisma; one codebase and one deploy. Long-running work must be chunked; no always-on worker |
| B | Next.js frontend + separate NestJS backend in its own folder | Clean separation and an always-on worker, but two deploys, an API contract to maintain, and a host beyond Vercel. Considered and then dropped by the owner |
| C | Off-the-shelf engine (Medusa / Saleor) + Next frontend | Cart/promotions/inventory built in, but discards existing schema and admin; India-specific parts, price history and channel connectors still custom |

The owner chose A: "Next handles backend itself." To keep a later split cheap, all business logic lives in `src/server/` and route handlers stay thin.

## 5. Architecture

```
src/
  app/                    UI routes (storefront, /admin), thin route handlers in app/api
  server/                 all business logic, no React imports
    db.ts                 Prisma client
    money.ts              paise helpers, GST split, formatting
    auth/                 sessions, password hashing, roles
    catalog/              products, categories, search, cached reads
    pricing/              price history, sales, coupons, effective price
    inventory/            stock ledger, reservations, channel allocation
    channels/             adapter interface + manual, amazon (stub), flipkart (stub)
    cart/
    orders/               order state machine, invoices
    payments/             Razorpay adapter, webhook handling
    shipping/             adapter interface + manual, shiprocket; pincode rules
    reviews/
    recommendations/
    settings/             typed settings registry
    jobs/                 Postgres job queue + runner
    security/             rate limit, idempotency, audit log
  components/ui/          shadcn components
```

**Rules**
- Route handlers and server actions validate input with zod, resolve the actor from the session cookie, and call one `server/*` function. No Prisma calls in `app/`.
- Modules call each other only through their exported functions, never each other's tables.
- Actor and role come from the session only, never from the request body.

### 5.1 Money

- All amounts are **integer paise** (`Int`) in the database and in code. `₹1,299.00` is `129900`. Prisma `Float` money fields are migrated.
- Retail prices are **GST-inclusive** (Indian MRP convention). Each product carries `hsnCode` and `gstRatePct`. The GST portion is derived at invoice time: `tax = round(price × rate / (100 + rate))`, half-up, per line.
- One formatter: `₹1,29,900` style (`en-IN`), tabular figures in UI.

### 5.2 Background work without Redis

- `Job` table: `id, type, payload (json), status (PENDING|RUNNING|DONE|FAILED), attempts, runAt, lockedAt, lastError, dedupeKey (unique, nullable)`.
- Side effects (emails, courier booking, review requests, channel stock pushes, release of expired reservations, daily recommendation rebuild) are **written as jobs in the same database transaction** as the change that causes them (transactional outbox).
- Jobs are run two ways: right after the request via Next `after()`, and by a sweeper route `/api/cron/jobs` (secret-protected) called by Vercel Cron for anything left over or scheduled. Claiming uses `UPDATE … WHERE status='PENDING' AND runAt<=now() … FOR UPDATE SKIP LOCKED`. Retries back off exponentially, max 8 attempts, then `FAILED` and visible in admin.
- **Open item:** Vercel Hobby crons run at most once a day. If the plan is Hobby, `after()` carries the load and the daily cron is only a sweeper; time-sensitive scheduled jobs (reservation release) are also triggered lazily on reads of the affected product.

### 5.3 Security baseline (part 1)

- Passwords: Node built-in `crypto.scrypt` with per-user random salt (no native deps). Existing static-salt SHA-256 hashes are verified once at login and rehashed; a forced reset is offered for accounts that never log in.
- Sessions: random 32-byte token in an `httpOnly; Secure; SameSite=Lax` cookie; the database stores only its SHA-256 hash; rotation on login and role change; expiry 30 days, admin 12 hours.
- Rate limits: `RateLimit(key, windowStart, count)` upsert, applied to login, signup, password reset, coupon apply, review submit, search.
- Idempotency: `IdempotencyKey(key, scope, requestHash, responseJson, createdAt)` with a unique `(scope, key)`; required on order creation and payment creation.
- Webhooks (Razorpay, courier) verify signatures and are de-duplicated by event id in `WebhookEvent`.
- Admin changes go to `AuditLog(actorId, action, entity, entityId, before, after, at)`.
- Secrets (gateway keys, API tokens) live only in environment variables, never in the `Setting` table.
- Remove unused dependencies (`next-auth`, `stripe`); keep the security headers; tighten CORS to same-origin.

## 6. Domain design

### 6.1 Catalog
- Storefront pages read products and categories from the database through `server/catalog`, cached with `use cache` + `cacheTag('product:<id>')`, invalidated on admin edits.
- The seed script imports the current `src/lib/data.ts` products, then `data.ts` is deleted.
- New product fields: `hsnCode`, `gstRatePct`, `installable` (bool), `mrp` (paise), `price` (paise), `lowStockThreshold`.

### 6.2 Inventory and sales channels
- **Ledger:** `StockMovement(id, productId, channel (WEBSITE|AMAZON|FLIPKART|ADMIN), delta, reason (SALE|RESERVE|RELEASE|RETURN|RESTOCK|ADJUST|IMPORT), refType, refId, actorId, createdAt)`. `Product.stockQty` is the cached sum, updated in the same transaction with a guarded update (`SET stockQty = stockQty - n WHERE stockQty >= n`); zero rows updated means out of stock.
- **Reservations:** placing an order reserves its quantities for 15 minutes while payment completes; payment success converts them to `SALE`, expiry or failure releases them. COD orders convert immediately.
- **Channel listings:** `ChannelListing(productId, channel, externalSku, isListed, reservedForChannel, lastPushedQty, lastPushedAt, needsPush)`.
- **Adapter interface** (`server/channels`): `pushStock(listing, qty)`, `importOrders(source)`, `capabilities`. Implementations:
  - `manual`: `pushStock` marks `needsPush` and the admin sees a "update these listings" list with the target quantity; `importOrders` accepts the CSV export from Seller Central / Flipkart Seller Hub and writes `SALE` movements.
  - `amazon` and `flipkart`: stubs implementing the same interface, filled in once API approval arrives (Amazon SP-API, Flipkart Marketplace API). Nothing outside `server/channels` changes when they land.
- Admin shows one stock number per product, the per-channel listing state, and the movement history.

### 6.3 Pricing, sales, coupons, price history
- **Price history:** `PriceHistory(productId, price, mrp, source (MANUAL|SALE_START|SALE_END|IMPORT), effectiveFrom)`. Written in the same transaction as every price change, and by jobs when a sale starts or ends. Seeded with today's price for every product.
- **Display:** a small line chart on the product page with 3M/6M/12M tabs, plus plain facts: lowest, highest, how today compares with the period average, and when the last increase happened. Shown only once a product has at least 30 days of history; before that, a single line: "Price tracking started on <date>".
- **Sales:** `Sale(id, name, startsAt, endsAt, isActive)` + `SaleItem(saleId, productId | categoryId, kind (PERCENT|FLAT|FIXED_PRICE), value)`. Effective price = lowest of base price and any active sale price. Overlapping sales: best price for the customer wins.
- **Coupons:** existing `Coupon` model, money in paise, plus `CouponRedemption(couponId, userId, orderId)` with a unique constraint to enforce per-user limits; global `usedCount` incremented with a guarded update. Coupons apply after sale prices; stacking rule: one coupon per order.

### 6.4 Cart and checkout
- Cart lives in the database for signed-in users and in a signed cookie id for guests; merged at login. The current zustand cart becomes a client cache of the server cart.
- Checkout steps: address (pincode decides delivery promise and installation eligibility) → delivery options → payment (Razorpay: UPI, card, net banking, EMI, wallet; COD if enabled for that pincode and under the COD limit) → confirmation.
- Totals are always recomputed on the server; the client never sends prices.

### 6.5 Orders
State machine (in code, every transition writes `OrderHistory` and may enqueue jobs):

```
PENDING_PAYMENT ─► CONFIRMED ─► PACKED ─► SHIPPED ─► OUT_FOR_DELIVERY ─► DELIVERED
      │                │           │                                        │
      ▼                ▼           ▼                                        ▼
  CANCELLED        CANCELLED   CANCELLED                            RETURN_REQUESTED ─► RETURNED ─► REFUNDED
(payment failed/expired)
```
- COD orders start at `CONFIRMED`. Paid orders move to `CONFIRMED` only on a verified Razorpay webhook or verified signature, whichever comes first, applied idempotently.
- `Payment(id, orderId, gateway, gatewayOrderId, gatewayPaymentId, amount, status, rawLast, createdAt)` separate from `Order`; refunds are `Refund` rows.
- Invoice: GST tax invoice PDF generated on `CONFIRMED`, with the seller GSTIN from settings.

### 6.6 Shipping and tracking
- Adapter interface (`server/shipping`): `quote(pincode, weight)`, `createShipment(order)`, `trackingUrl(awb)`, `handleWebhook(event)`.
  - `manual`: admin enters courier name and AWB; tracking page shows the courier link and admin-updated status.
  - `shiprocket`: creates shipments, gets AWB and label, receives tracking webhooks that move the order state.
- Pincode rules from settings: Jaipur pincode list → same-day delivery and free installation; serviceable-pincode check at product page and checkout.
- Customer order page shows the timeline from `OrderHistory`.

### 6.7 Reviews
- Only buyers with a `DELIVERED` order for the product can review (marked verified). A review request email goes out N days after delivery (job; N in settings).
- Admin moderates (approve, hide, reply). Rating summary cached on the product.

### 6.8 Recommendations (no ML)
- "Frequently bought together": nightly job builds `ProductAffinity(productId, relatedId, score)` from order co-occurrence.
- "Similar": same category, nearest price band, in stock.
- "Recently viewed": client-side list.
- Falls back to admin-picked featured products when data is thin.

### 6.9 Settings and admin
- A typed **settings registry** in code: each setting has key, group, zod schema, default and label. Stored in `Setting`; read through a cached getter; the admin settings UI is generated from the registry. Examples: store details and GSTIN, Jaipur pincodes, COD on/off and limit, free-shipping threshold, shipping rates, reservation minutes, review-request delay, low-stock threshold default, announcement bar text.
- Admin areas: dashboard, products (incl. price and stock), inventory and channels, orders, shipments, customers, sales, coupons, reviews, content (hero, homepage), settings, jobs (failed jobs with retry), audit log.
- Roles: `SUPER_ADMIN` (settings, users), `ADMIN` (everything else). Every admin route checks role on the server.

## 7. Design direction (storefront and admin)

From the earlier design audit:
- **Character:** local, dependable, hands-on. **World:** the showroom counter and the technician's home visit.
- Slate neutral ramp for surfaces and text; orange as the single accent, darkened to ≈ `#C2410C` wherever white text sits on it (≥ 4.5:1); electric blue removed.
- Manrope for the interface at 400/500/600, a mono for prices, order and AWB numbers. No uppercase tracked labels, no gradients, glows or emoji.
- **Signature:** the install/delivery status line (Ordered · Delivered · Installed), used on the hero order card, product cards ("Installation included" for Jaipur) and the order tracking page.
- shadcn/ui as the component base; motion only where it explains something (cart add, price tween, menu open), one easing curve, `prefers-reduced-motion` respected.
- Claims shown only where true for the visitor's pincode; testimonials kept small and few.

## 8. Build order

Each part gets its own short design pass and plan before code.

1. **Foundation:** Docker Postgres, money migration to paise, security baseline (5.3), job queue, settings registry, storefront reading from the database, seed from `data.ts`, test setup.
2. **Catalog and design system:** shadcn tokens per section 7, header/footer, home, category, product pages.
3. **Cart, checkout, payments, orders, shipping:** 6.4–6.6 with manual shipping adapter first.
4. **Pricing:** price history, sales, coupons.
5. **Reviews and recommendations.**
6. **Admin completeness and channels:** inventory ledger UI, manual channel adapter, CSV import, jobs and audit views.

## 9. Testing

- Vitest for `server/*` against a real Postgres test database in Docker (no mocked database for money, stock or state-machine logic).
- Concurrency tests: two simultaneous orders for the last unit → exactly one succeeds; duplicate webhook → one state change; same idempotency key twice → same order.
- Security tests for each part: IDOR on orders/addresses, role checks on every admin route, webhook signature rejection, rate limits.
- Playwright end-to-end for checkout once the browser can be installed locally (needs the `@playwright/test` dev dependency).

## 10. Left to the builder

- Exact Prisma migration steps for Float → paise (expand, backfill, swap).
- Chart library for price history (prefer a small one or hand-rolled SVG).
- Cookie signing details, cache tag naming, file layout inside each module.
- Which shadcn components to add per part.

## 11. Open items for the owner

- Hosted Postgres before launch (Vercel Storage / Neon).
- Vercel plan (Hobby vs Pro) — decides cron frequency (5.2).
- GST registration: GSTIN and whether tax invoices are issued from day one.
- Shiprocket (or direct Delhivery) account for the shipping adapter.
