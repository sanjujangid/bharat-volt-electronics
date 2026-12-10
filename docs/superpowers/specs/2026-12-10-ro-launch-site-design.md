# RO launch site — design

Date: 2026-12-10 · Branch: `feat/brand-landing` · Status: awaiting owner approval

## Intent

Bharat Volt's main business is RO: selling purifiers, renting them, and servicing them. Aerixa kitchen appliances come second. The site should present the real RO range the way a phone brand presents a new phone before launch: every feature shown large and clearly, the product looking premium, and no price shown. The visitor then asks for the price on WhatsApp.

**Positioning (owner, 2026-12-10):** these purifiers are other companies' products. Bharat Volt chooses them and sells them on its own terms, as part of its own business plan. The owner's view is that they are as good as or better than the expensive big-name brands, and cost less. The copy carries this as value: "the stages and features of a premium purifier, without the big-brand price", backed by Bharat Volt's fitting, rental and service plans.

Copy rules for this positioning:
- No competitor is named.
- No unverifiable "better than X" or "No.1" claims.
- Product photos and series names stay as the makers printed them.

Today the site shows made-up "BharatVolt Aquaneer" purifiers as procedural 3D models that don't match anything the shop sells. They are being replaced with the 7 models the shop actually stocks.

## Goals

- Show all 7 real RO models with real photos (cut out from the supplied posters), their colours, and their features.
- Present the common specs in a large, scannable layout, as on a launch page.
- Show the three service plans with their prices: RO rental, annual RO plan with parts, Aerixa service plan.
- Keep Aerixa visible, but as the secondary range.
- Use exactly 2 brand colours. The page must feel sleek and premium, and be fast on mid-range phones.
- Use exactly one 3D moment on the whole site: "Inside the purifier", with the filtration stages driven by scroll.

## Non-goals

- Product prices, a cart, or checkout. Products stay "price on enquiry"; only the service plans show prices.
- Separate 3D models for each product.
- New pages beyond what is listed below.

## Anti-goals (a failure even if it works)

- The page looks like a pile of dealer posters: busy backgrounds, other brands' slogans, mixed fonts.
- Using claims or names that aren't Bharat Volt's own. Specifically: "World's No.1 Copper RO", the other dealer name "AQUA HOUSE Jaipur", or an ISI mark on a model whose whole unit isn't certified.
- A mobile visitor waits on a blank 3D box before seeing the product.

## Constraints

- Next.js 16.5.1 running with `--webpack`, because Smart App Control blocks the Turbopack native binary. Any new native dependency may be blocked the same way.
- Existing stack: Tailwind 4, framer-motion, three + @react-three/fiber, shadcn/ui. No new UI library.
- Enquiries go through WhatsApp (`EnquireButton`, `whatsappUrl`). This flow is unchanged.
- Source images are 1024–1280 px posters. In most of them the product fills about 60–70% of the height, so cut-outs come out roughly 600–900 px tall.

## Catalog (from the posters and the owner)

| Slug | Model | Series (as on the poster) | Colours with a photo | Colours without a photo | Model features |
|---|---|---|---|---|---|
| `aqua-grand-plus` | Aqua Grand+ | Aqua Grand | Black-copper, White | — | Clear top cover showing the filters, 100 GPD booster pump, RO/UV/UF/TDS/ALK/Cu stage indicators, imported mould |
| `aqua-veda` | Aqua Veda | Apple Water Purifier | Aqua, Black | White, Blue | Detachable tank, LED indicators |
| `aquatica` | Aquatica | Nexus Series | Black, White | — | Touch & Start, copper tap, angled filter window, Triple Power Technology |
| `ai-qua` | Ai Qua | Organic Series | Black-copper | — | Smart LED indicator, copper handle, RO+UV+UF+ALK+Cu+Zn+TDS, 100% ABS body |
| `multipro` | MultiPro | Nexus Series | Black-copper, White-blue | — | Hex-pattern body, TDS controller, pH enhancer, LED |
| `brio` | Brio | Nexus Series | Black-copper | — | Copper front panel, LED panel (Power / Purifying / Tank full) |
| `atlas` | Atlas | Atlas | Black, White | — | Faceted body, vertical LED panel (Power / Purification / Tank full) |

Source posters: `assets/ro-posters/` (outside `public/`, so they are never served).

The Ai Qua cut-out comes from `ai-qua-black-box.jpg`. The other Ai Qua poster carries another dealer's name, so it is used only as a reference.

### Common specs, all models (from the owner; shown as "Approx." wherever it's a range)

| Spec | Value |
|---|---|
| Storage | 10–15 L |
| Purification rate | 12–15 L/hour |
| Stages | 7 to 9: Pre-filter, Sediment, Carbon, RO, UV, UF, TDS adjuster, Copper / Alkaline / Zinc |
| Max input TDS | 2,500 ppm |
| Mounting | Wall-mount and counter-top |
| Size | Approx. 40 × 28 × 52 cm |
| Weight | Approx. 8–10 kg (dry) |
| Warranty | 1 year comprehensive |
| Sediment / carbon filter life | 4,500–6,000 L or 6–12 months, depending on input TDS |
| RO membrane life | 6,000–9,000 L or 1–2 years, depending on input TDS |
| Power | 24–36 W, 230 V AC, 50 Hz |
| Body and certification | Food-grade ABS body, ISI-marked electrical components |

## Service plans (prices shown)

| Plan | Price | Website line |
|---|---|---|
| RO Rental | ₹500/month + ₹2,000 refundable security deposit | "Rent an RO for ₹500/month. For homes, PGs, students and renters who want clean water without paying for a purifier up front." |
| RO Annual Service (with parts) | ₹3,000/year | "₹3,000/year — complete RO servicing including replacement parts." |
| Aerixa Service (without parts) | ₹3,000/year | "₹3,000/year — service and maintenance for your Aerixa chimney, geyser, hob and other appliances (spare parts extra)." |

Terms. These are proposals from the designer: the owner saw them and didn't correct them, so the owner must re-confirm them before launch.

- **Annual RO plan includes:** 3 service visits a year, plus one yearly change of the sediment filter, pre-carbon, post-carbon, and the Copper/Alkaline/Zinc cartridge.
- **Annual RO plan excludes (billed separately):** RO membrane, pump, SMPS adaptor, UV lamp, solenoid valve.
- **Rental:** service and filter changes are free for the whole rental period, the deposit is refunded when the unit is returned, and the minimum term is 3 months.
- **Aerixa plan:** service and maintenance visits and labour only. Any replaced part, filter, motor or heating element is billed separately.

## Approaches considered

- **A — Photos plus 2D SVG stage animation, three.js removed.** The lightest option, but it has no "turn it yourself" moment.
- **B — Photos plus a single lazy-loaded 3D "Inside the purifier" scene.** ← **Chosen by the owner.** The product looks real in its photos, and the one wow moment is spent explaining the filtration stages, which all 7 models share.
- **C — A procedural 3D model for each product.** Rejected: hand-built copies look fake next to the real photos, cost the most to build, and are the heaviest on phones.

## Design

### Colour: two colours

**Ink** (near-black, `#0b0b0d` family) and **copper** (`#e07a3f` dark / `#b4501f` light). Both are already in the tokens, and nearly every product's own body is black-copper.

- Greys are tints of ink only.
- The blue cabinet colours, the blue-based drawings and the blue SVGs are removed.
- Product photos are exempt from the rule. The White-blue MultiPro photo stays as it is.
- Dark theme stays the default, and the light/dark toggle stays.

### Home page, in order (mobile-first)

1. **Hero.** Headline about clean water at home, the Bharat Volt RO lineup, a short subline about selling, renting and servicing.
   - Primary CTA: "Ask price on WhatsApp". Secondary CTA: "See all 7 models".
   - Visual: 3 cut-outs layered (Brio, Aquatica, Atlas Black) on the ink background with a soft copper rim light done in CSS.
   - The hero has no WebGL. The centre cut-out is the LCP image, loaded with `priority`.
2. **Lineup.** 7 model tiles: photo, name, series, colour dots.
   - On mobile: horizontal scroll-snap. On desktop: a grid.
   - Tapping a colour dot swaps the photo. Tapping the tile opens the model page.
3. **At a glance.** Six large number tiles: 9 stages · 12–15 L/hr · 2,500 TDS · 10–15 L · 24–36 W · 1-yr warranty.
4. **Inside the purifier (the 3D moment).**
   - A pinned section. As the visitor scrolls, a highlight of water moves through a translucent cutaway of the cartridges.
   - The text column names each stage and what it removes.
   - Details are in the 3D section below.
5. **Plans.** Three price cards: Rental, Annual RO, Aerixa.
   - Each card lists what's included and what's excluded, with a WhatsApp CTA that pre-fills the plan name.
6. **Compare.** A table of the 7 models. The common specs appear once above the table, and the table lists only model-specific features and colours.
   - The first column is sticky, and the table scrolls horizontally on mobile.
7. **Aerixa range (secondary).** A compact photo grid by category, linking to `/products?category=…`. This replaces the current 3D `ScrollShowcase`.
8. **The existing sections, kept:** why us, service at home, visit, testimonials, FAQ, final CTA band.

### Model page `/products/[slug]` (RO models)

- **Photo stage** with a colour switcher (photo crossfade), feature chips, "Price on enquiry", and the two WhatsApp CTAs.
- **Highlights strip.** The model's own features as large lines, launch-page style.
- **Specifications** table: the common specs plus the model's colours and features.
- **Filter life and plans**, linking to the plans section on `/ro`.
- Related models.

Aerixa product pages keep their layout, with the photo only: the 3D view and the 3D/Photo tabs are removed.

### `/ro` page

Hero (photo) → lineup grid → Inside the purifier (the same 3D section) → plans (`#plans`) → RO service for any brand → how a visit works → CTA.

### `/services` page

Adds the plans section. The Aerixa plan is listed first there.

### Navigation

Unchanged, except that the "RO service" label becomes **"RO purifiers"**.

### The one 3D scene: `FiltrationScene`

- **What it shows:** a stylised translucent shell with cartridges in stage order. Each cartridge glows in copper as the scroll reaches its stage, and a band of water moves along the tubing.
  - It is not a copy of any one model, so it doesn't compete with the photos.
- **Stages shown (9):** Pre-filter · Sediment · Carbon · RO membrane · UV · UF · TDS adjuster · Copper · Alkaline/Zinc.
  - The text says "7 to 9 stages, depending on model".
- **Loading:**
  - three.js and the scene are fetched only when the section is within about one viewport, and never in the initial bundle.
  - One `<Canvas>` per page, `dpr` up to 1.5.
  - `frameloop="demand"`, invalidated on scroll, so no frames are drawn while the visitor is idle.
- **Fallback:** a 2D SVG with the same layout and the same scroll-driven highlight. It is used for:
  - no WebGL, a lost context, or `prefers-reduced-motion`
  - `navigator.connection.saveData`
  - `deviceMemory ≤ 2`
  - and until the 3D's first frame is drawn, so the box is never blank.
- **Deleted:**
  - All per-product models: chimney, hob, induction, geyser, air fryer, ro, cabinet.
  - `ProductStage`, `model-spec`, `ProductVisual`.
  - `HeroShowcase`, `ROSpotlight`, `ScrollShowcase`, and the 3D parts of `ProductViewer`.
  - `studio.tsx` and `materials.ts` are kept only if the new scene uses them.

### Data model (`src/content/products.ts`)

- Product gets:
  - `series: string`
  - `colours: { label; swatch; image? }[]` (first entry = default)
  - `features: string[]`
  - `image: string` (now required)
- `visual` and `finishes` are removed.
- The brand union becomes `'Aerixa' | 'RO'`. RO products show their series as the eyebrow instead.
- `RO_COMMON_SPECS` and `PLANS` are constants exported from content, so pages and tests share one source.

### Image cut-outs

- A script `scripts/cutout.mjs` takes a poster plus a crop box and writes a background-free, trimmed WebP to `public/products/ro/<slug>-<colour>.webp`, at most 1000 px tall.
- **How the background is removed:** first try `@imgly/background-removal` running in the cached headless Chromium (WASM, so Smart App Control can't block it). Fallback: `rembg` via Python, if Smart App Control allows it.
- Do a spike on one poster first and check the edges by eye.
- Posters that show two units or a box (Aqua Veda, Aqua Grand+ White, Ai Qua) are cropped to a single unit before removal.
- Each cut-out is checked by eye at 2× on both the ink and the light backgrounds.

### Content and copy

- No product prices.
- The FAQ answer "Why are prices not shown" is changed to cover product prices only, since plan prices are now shown.
- Copy lines that have to change: the hero/RO copy mentioning Aquaneer or Aqua Royal Blue, `roServices`, category summaries, metadata descriptions, `brandLine`.

### Performance budget (checked on a production build, not dev)

- Lighthouse mobile performance ≥ 90 on `/`, `/ro` and one model page.
- LCP < 2.5 s at simulated 4G.
- three.js absent from the initial JS of `/`. It loads only when the Inside section comes into view.
- At most 1 WebGL context on any page.

### Tests (`node:test`, alongside the existing ones)

- Exactly 7 RO products, with the slugs above.
- Every colour image exists under `public/`.
- Every RO product has at least one colour that has an image.
- No product has `price` or `mrp`.
- There are exactly 3 plans, with the prices above.
- Copy is free of banned strings: "World's No.1", "AQUA HOUSE", "Aquaneer", "Aqua Royal Blue".
- Common specs include the warranty and the TDS limit.
- Visual checks are Playwright screenshots at 390 px and 1366 px of `/`, `/ro` and `/products/brio`, plus the bundle check above.

### Designer's own calls (check these)

1. **Aqua Royal Blue cabinet is removed.** It was the earlier stand-in for the clear-top Aqua Grand+, with the same RO/UV/UF/TDS/ALK/Cu indicators. If it's a separate product, it comes back.
2. **Aqua Veda White and Blue** have no photo. They appear as "Also in White, Blue" text rather than as dots that change the photo.
3. **Plan terms** are the proposals above.
4. **Nav label** "RO service" becomes "RO purifiers".

## Left to the builder

- Exact cartridge geometry and timing of the water band.
- Hero composition details.
- The copy itself, within the rules above.
- Whether `studio.tsx` and `materials.ts` survive.
