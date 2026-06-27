# Bharat Volt Electronics — Backend Documentation

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 App Router (API Routes) |
| Database | PostgreSQL |
| ORM | Prisma 6 |
| Auth | Custom session tokens (Web Crypto API) |
| Email | Resend |
| File Upload | Vercel Blob |
| Payments | Razorpay |

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
# Fill in your DATABASE_URL and other values
```

### 3. Set up database
```bash
# Create database (PostgreSQL must be running)
createdb bharatvolt_dev

# Push schema and generate client
npm run db:push

# Seed with sample data
npm run db:seed
```

### 4. Start development server
```bash
npm run dev
```

---

## Database Commands

| Command | Description |
|---|---|
| `npm run db:generate` | Regenerate Prisma client after schema changes |
| `npm run db:push` | Push schema to DB (dev — no migration files) |
| `npm run db:migrate` | Create migration file + apply (production-safe) |
| `npm run db:migrate:prod` | Apply pending migrations (CI/CD) |
| `npm run db:seed` | Seed the database with sample data |
| `npm run db:reset` | Reset DB and re-seed |
| `npm run db:studio` | Open Prisma Studio (visual DB browser) |

---

## API Reference

### Authentication
All authenticated endpoints expect either:
- `Cookie: bv-session=<token>` (set automatically on login)
- `Authorization: Bearer <token>` (for API clients)

### Endpoints

#### Auth
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Create account, returns session cookie |
| POST | `/api/auth/login` | — | Login, returns session cookie |
| POST | `/api/auth/logout` | — | Clear session |
| GET | `/api/auth/me` | ✓ | Get current user profile |
| PATCH | `/api/auth/me` | ✓ | Update name, phone, avatar |
| POST | `/api/auth/password` | ✓ | Change password |

#### Products
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/products` | — | List with filters |
| POST | `/api/products` | Admin | Create product |
| GET | `/api/products/:slug` | — | Product detail + reviews |
| PUT | `/api/products/:slug` | Admin | Full update |
| PATCH | `/api/products/:slug` | Admin | Partial update |
| DELETE | `/api/products/:slug` | Admin | Soft delete |

**GET /api/products query params:**
```
?category=chimneys    # filter by category slug
&search=kent          # full-text search
&featured=true        # featured only
&inStock=true         # in-stock only
&minPrice=5000        # min price
&maxPrice=50000       # max price
&brand=faber          # filter by brand
&sortBy=price         # price | popular | name | createdAt
&sortOrder=asc        # asc | desc
&page=1&limit=12      # pagination
```

#### Categories
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/categories` | — | All active categories with product count |
| POST | `/api/categories` | Admin | Create category |
| GET | `/api/categories/:slug` | — | Category detail + top products |
| PUT | `/api/categories/:slug` | Admin | Update |
| DELETE | `/api/categories/:slug` | Admin | Soft delete (if no products) |

#### Orders
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/orders` | ✓ | Own orders (or all for admin) |
| POST | `/api/orders` | — | Create order (guest or auth) |
| GET | `/api/orders/:id` | ✓ | Order detail + history |
| PATCH | `/api/orders/:id` | ✓ | Cancel (customer) or update status (admin) |

**POST /api/orders body:**
```json
{
  "items": [{ "productId": "...", "quantity": 2 }],
  "paymentMethod": "UPI",
  "couponCode": "BV10",
  "shippingName": "Rahul Kumar",
  "shippingPhone": "9876543210",
  "shippingLine1": "42 Tonk Road",
  "shippingCity": "Jaipur",
  "shippingState": "Rajasthan",
  "shippingPincode": "302021",
  "guestEmail": "guest@example.com"
}
```

#### Reviews
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/reviews` | — | Approved reviews (filter by product) |
| POST | `/api/reviews` | ✓ | Submit review (pending approval) |
| PATCH | `/api/reviews/:id` | Admin | Approve / reject |
| DELETE | `/api/reviews/:id` | ✓ | Delete own review |

#### Search
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/search?q=kent` | — | Full search |
| GET | `/api/search?q=ke&suggest=true` | — | Autocomplete suggestions |

#### Wishlist
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/wishlist` | ✓ | Get wishlist |
| POST | `/api/wishlist` | ✓ | Add to wishlist |
| DELETE | `/api/wishlist?productId=...` | ✓ | Remove from wishlist |

#### Coupons
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/coupons` | — | Validate coupon for cart |
| GET | `/api/coupons` | Admin | List all coupons |
| PUT | `/api/coupons` | Admin | Create coupon |

#### Payments
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/pay/rzp/create` | — | Initialize Razorpay payment |
| POST | `/api/pay/rzp/verify` | — | Verify payment after success |
| POST | `/api/hooks/rzp` | — | Razorpay event webhook |

#### Admin
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/admin/stats` | Admin | Dashboard metrics |
| GET | `/api/admin/products` | Admin | All products with admin filters |
| POST | `/api/admin/products` | Admin | Bulk operations |
| GET | `/api/admin/orders` | Admin | All orders |
| POST | `/api/admin/orders` | Admin | Bulk status update |
| GET | `/api/admin/user` | Admin | All users |
| GET | `/api/admin/user/:id` | Admin | User detail |
| PATCH | `/api/admin/user/:id` | Admin | Change role / activate |
| GET | `/api/admin/settings` | Admin | Site settings |
| PUT | `/api/admin/settings` | Admin | Update settings |

#### Other
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/newsletter` | — | Subscribe |
| DELETE | `/api/newsletter?email=...` | — | Unsubscribe |
| POST | `/api/upload` | Admin | Upload image |
| DELETE | `/api/upload` | Admin | Delete image |
| GET | `/api/me/addr` | ✓ | List addresses |
| POST | `/api/me/addr` | ✓ | Add address |
| PUT | `/api/me/addr/:id` | ✓ | Update address |
| DELETE | `/api/me/addr/:id` | ✓ | Delete address |
| GET | `/api/health` | — | Health check |

---

## Seed Accounts

After running `npm run db:seed`:

| Role | Email | Password |
|---|---|---|
| Super Admin | arjun@bharatvolt.com | Admin@BV2025! |
| Admin | admin@bharatvolt.com | Admin@BV2025! |
| Customer | rahul@example.com | User@BV2025! |

## Coupon Codes

| Code | Type | Value |
|---|---|---|
| `BV10` | 10% off | Min ₹2,000 |
| `FIRST15` | 15% off | Min ₹1,000 |
| `SOLAR20` | ₹20,000 flat | Solar only, min ₹80,000 |
| `FREESHIP` | Free shipping | Any order |

---

## Production Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Add all env variables from `.env.example`
4. Set `DATABASE_URL` to a hosted PostgreSQL (Neon, Supabase, or Railway)
5. Deploy — Prisma generate runs automatically via `postinstall`

### Database Migration in Production
```bash
# Run once before first deployment or after schema changes
npx prisma migrate deploy
```

### Environment Variables Required for Production
- `DATABASE_URL` — PostgreSQL connection string
- `SESSION_SECRET` — 64-char random string
- `NEXT_PUBLIC_SITE_URL` — your domain
- `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` — payment gateway
- `RAZORPAY_WEBHOOK_SECRET` — for webhook verification
- `RESEND_API_KEY` — transactional emails
- `BLOB_READ_WRITE_TOKEN` — file uploads (Vercel Blob)

---

## Error Response Format

All API errors return:
```json
{
  "success": false,
  "error": "Human-readable error message",
  "details": { "optional": "extra info" }
}
```

## Success Response Format

All successful responses return:
```json
{
  "success": true,
  "data": { "...": "actual payload" }
}
```

Paginated endpoints include:
```json
{
  "success": true,
  "data": {
    "data": [...],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 12,
      "pages": 9,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```
