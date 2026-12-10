# RO Launch Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the invented Aquaneer RO line and per-product 3D with the shop's 7 real RO models (cut-out photos), service plans with prices, and a single lazy-loaded "Inside the purifier" 3D section, in an ink + copper launch-page design.

**Architecture:**
- **Content:** lives in `src/content/` (products, plans, common specs) as typed constants. Pages and tests read from there.
- **UI pieces:** pure helpers in `src/lib/ro.ts` and `src/lib/stages.ts` hold the logic that tests can reach. The client components that use them are thin.
- **3D:** exactly one WebGL scene (`FiltrationScene`). It loads only when its section nears the viewport, and an SVG twin covers every non-3D case.

**Tech Stack:** Next.js 16.5.1 (`--webpack`), React 19, Tailwind 4, framer-motion 12, three 0.187 + @react-three/fiber 9, node:test, sharp, @imgly/background-removal (browser), playwright-core (scratch only).

**Spec:** `docs/superpowers/specs/2026-12-10-ro-launch-site-design.md`

## Global Constraints

- **Two brand colours only:** ink (`--background`/`--ink` family) and copper (`--primary`/`--copper`).
  - No blue anywhere in UI chrome.
  - Product photos are exempt.
- **No product prices** (`price`/`mrp` never on `Product`). Only the 3 plans show ₹.
- **Banned strings anywhere in `src/`:** `World's No.1`, `AQUA HOUSE`, `Aquaneer`, `Aqua Royal Blue`, `BharatVolt RO`.
- **No competitor brand names in copy.**
- **Positioning line, verbatim:** "the stages and features of a premium purifier, without the big-brand price".
- **Ranged specs** are shown with "Approx." where the spec says approx.
- **Builds:**
  - Production builds use `npx next build --webpack` (Smart App Control blocks Turbopack's native binary).
  - Dev is already running on :3000; reuse it.
- **At most 1 WebGL context per page.** three.js must not be in the initial JS of any page.
- Enquiry flow stays `EnquireButton product="…"` → WhatsApp. Don't change `src/lib/enquiry/*`.
- **Tests:** `npm test` (node:test, `.test.ts` beside source). Also `npm run typecheck` and `npm run lint` must pass at every commit.

## Review Focus

1. **A colour with no photo** (Aqua Veda White/Blue) must never render as a dot that swaps to a blank image. It shows as "Also in White, Blue" text. → `switchableColours` test, Task 3.
2. **No WebGL, `prefers-reduced-motion`, Save-Data, or `deviceMemory ≤ 2`** → the SVG stage view, never an empty box. The 3D box also shows the SVG until its first frame. → `canUse3D` test, Task 4.
3. **Old Aquaneer / Aqua Royal Blue URLs** (`/products/bharatvolt-aquaneer*`, `/products/aqua-royal-blue-ro-cabinet`) shared on WhatsApp must redirect to `/ro`, not 404. → curl check, Task 6.
4. **The WhatsApp prefill** for a model in a chosen colour, and for each plan, must name it exactly ("Brio (Black)", "RO Annual Service Plan (₹3,000/year)"). → `enquiryLabel` / `planEnquiryLabel` tests, Task 3.
5. **At 390 px width:** the compare table scrolls sideways with the model column pinned, the lineup snaps tile by tile, and nothing overflows the page horizontally. → overflow assertion in the Task 7 screenshot script.

---

### Task 1: Product cut-outs from the posters

**Files:**
- Create: `scripts/cutouts.json`
  - One entry per output: `{ "out": "<slug>-<colour>", "src": "<poster file>", "crop": [left, top, width, height] }`
  - Crop boxes are in poster pixels and enclose exactly one unit with ~2% margin.
- Create: `scripts/cutout.mjs`
  - Crops each poster with sharp.
  - Removes the background in the cached headless Chromium via `@imgly/background-removal` (WASM, loaded from a local page served from `scripts/`).
  - Trims the result and writes `public/products/ro/<out>.webp` (max 1000 px tall, quality 86, alpha kept).
- Create: `public/products/ro/*.webp` (12 files, listed below)
- Modify: `package.json`
  - devDependencies: `sharp`, `@imgly/background-removal`, `playwright-core`
  - script `"cutouts": "node scripts/cutout.mjs"`

**Interfaces:**
- Produces these 12 files: `aqua-grand-plus-black`, `aqua-grand-plus-white`, `aqua-veda-aqua`, `aqua-veda-black`, `aquatica-black`, `aquatica-white`, `ai-qua-black`, `multipro-black`, `multipro-white`, `brio-black`, `atlas-black`, `atlas-white`, each as `/products/ro/<name>.webp`.
- Source posters, all in `assets/ro-posters/`:
  - `aqua-veda-aqua-black.jpg` gives both Aqua Veda files (two crops).
  - `ai-qua-black` comes from `ai-qua-black-box.jpg` (crop out the box).
  - `aqua-grand-plus-white` comes from `aqua-grand-plus-white.jpg` (crop out the box).

- [ ] **Step 1: Spike one cut-out.** Write `cutout.mjs` and run it on `brio-black` only (`node scripts/cutout.mjs brio-black`).
  - Expected: `public/products/ro/brio-black.webp` exists, has a transparent background, and the edges are clean when viewed at 2× on `#0b0b0d` and `#f6f6f5`.
  - If the imgly route fails (blocked, or no model download), try `python -m rembg i` instead.
  - If both fail, stop and report to the owner. Don't hand-trace.
- [ ] **Step 2: Run all 12.**
  - Run: `npm run cutouts`
  - Expected: 12 webp files, each ≤ 1000 px tall and ≤ 150 KB.
- [ ] **Step 3: Contact-sheet check.**
  - Build a scratch HTML page that shows all 12 on both backgrounds, and screenshot it with playwright-core (Chromium at `%LOCALAPPDATA%/ms-playwright/chromium-1255/chrome-win64/chrome.exe`).
  - Expected: every unit is complete (tap, feet and top intact), with no poster text, splash or box remnants. Re-crop and fix anything that fails.
- [ ] **Step 4: Commit.** `git add scripts/ public/products/ro package.json package-lock.json && git commit -m "feat: RO product cut-outs from posters"`

---

### Task 2: Real RO catalog and plans; remove per-product 3D

The `Product` shape loses `visual`/`finishes`, and that removal breaks every per-product 3D consumer. Delete those consumers in this same task so typecheck stays green. The home page and `/ro` lose their 3D showcases until Tasks 5 and 6 rebuild them.

**Files:**
- Modify: `src/content/products.ts`
  - New types.
  - Remove the `ro()` helper, the Aquaneer entries, the Aqua Royal Blue entry, all `visual` fields, and `EXT`'s role in visuals.
  - Add the 7 RO products and `RO_COMMON_SPECS`.
  - Update the `ro` category summary and the header comment.
- Create: `src/content/plans.ts`
- Modify: `src/content/products.test.ts` (replace the Aquaneer-era RO tests)
- Create: `src/content/plans.test.ts`
- Create: `src/content/copy.test.ts` (banned-strings scan of `src/**/*.{ts,tsx}`, excluding itself)
- Modify: `src/components/product/product-card.tsx` (`ProductMedia` is photo-only)
- Modify: `src/components/product/product-viewer.tsx`
  - Photo-only, with a colour tablist when `switchableColours(p).length > 1`.
  - Stub the helper inline as `p.colours?.filter(c => c.image) ?? []` until Task 3 replaces it.
- Modify: `src/app/page.tsx` (remove `HeroShowcase`, `ROSpotlight`, `ScrollShowcase`; the hero's right column shows `<Image src="/products/ro/brio-black.webp" priority>` for now)
- Modify: `src/app/ro/page.tsx` (remove `ROSpotlight`)
- Modify: `src/app/products/[slug]/page.tsx` (`brandLine[p.brand].eyebrow` → `productEyebrow(p)`, `brandLine[p.brand].meta` → `brandMeta[p.brand]`; `brandLine` is deleted)
- Modify: `src/app/warranty/page.tsx:38` (`'RO'` → "1 year comprehensive, through Bharat Volt")
- Delete:
  - `src/components/three/models/*`
  - `src/components/three/product-stage.tsx`, `product-scene.tsx`
  - `src/lib/model-spec.ts` (+ test)
  - `src/components/product/product-visual.tsx`
  - `src/components/home/hero-showcase.tsx`, `ro-spotlight.tsx`, `scroll-showcase.tsx`
- Modify: `src/lib/showcase.ts`
  - Keep only `watchContextLoss`, and rename the file to `src/lib/webgl.ts`.
  - Move its test to `src/lib/webgl.test.ts`.
  - Delete the other showcase tests.
- Keep: `src/components/three/studio.tsx`, `materials.ts` (Task 4 decides)

**Interfaces:**
- Produces in `src/content/products.ts`:

```ts
export type Colour = { label: string; swatch: string; image?: string }   // swatch: CSS colour of the body
export type Product = {
  slug: string; name: string; brand: 'Aerixa' | 'RO'; series?: string
  category: CategorySlug; tagline: string; description: string; sizes?: string
  specs: { label: string; value: string }[]
  image: string                 // RO: equals colours[0].image
  colours?: Colour[]            // RO only; first = default
  features?: string[]           // RO only; model highlights, shown large
}
export const RO_COMMON_SPECS: { label: string; value: string }[]
export function productEyebrow(p: Product): string   // Aerixa → 'Aerixa · authorised dealer'; RO → `${p.series} · sold, fitted and serviced by Bharat Volt`
export const brandMeta: Record<Product['brand'], string>  // replaces brandLine.meta
```

- Produces in `src/content/plans.ts`:

```ts
export type Plan = { slug: 'ro-rental' | 'ro-annual' | 'aerixa-annual'; name: string; price: string; period: string; note?: string; line: string; bestFor?: string; includes: string[]; excludes: string[] }
export const PLANS: Plan[]
```

`RO_COMMON_SPECS`, in this order and with these exact values:

| label | value |
|---|---|
| Storage | Approx. 10–15 litres |
| Purification rate | 12–15 litres/hour |
| Stages | 7 to 9: Pre-filter, Sediment, Carbon, RO, UV, UF, TDS adjuster, Copper / Alkaline / Zinc |
| Max input TDS | Up to 2,500 ppm |
| Mounting | Wall-mount and counter-top |
| Size | Approx. 40 × 28 × 52 cm |
| Weight | Approx. 8–10 kg (dry) |
| Warranty | 1 year comprehensive |
| Sediment and carbon filters | 4,500–6,000 litres or 6–12 months, depending on input TDS |
| RO membrane | 6,000–9,000 litres or 1–2 years, depending on input TDS |
| Power | 24–36 W, 230 V AC, 50 Hz |
| Body | Food-grade ABS, ISI-marked electrical components |

The 7 RO products. Name = model. Every one has `brand: 'RO'` and `category: 'ro'`.

| slug | series | colours (label, swatch, image) | specs rows | features |
|---|---|---|---|---|
| `aqua-grand-plus` | Aqua Grand | Black `#151517` img, White `#f1f1ee` img | Purification: RO + UV + UF + TDS + Alkaline + Copper | Clear top cover shows every filter · 100 GPD booster pump · Stage indicators: RO, UV, UF, TDS, ALK, Cu · Imported mould body |
| `aqua-veda` | Apple Water Purifier | Aqua `#5fc4c8` img, Black `#151517` img, White `#f1f1ee` no img, Blue `#7c9fd6` no img | Purification: RO + Zinc + Copper + Alkaline | Detachable tank · LED indicators · Four colours |
| `aquatica` | Nexus Series | Black, White (img) | Purification: RO + UV + Alkaline + Copper + Zinc | Touch & Start · Copper-finish tap · Angled window over the filters · Triple Power Technology |
| `ai-qua` | Organic Series | Black (img) | Purification: RO + UV + UF + Alkaline + Copper + Zinc + TDS | Smart LED indicator · Copper-finish handle · 100% ABS body |
| `multipro` | Nexus Series | Black, White (img) | Purification: RO + UV + Zinc + Copper + Alkaline | TDS controller · pH enhancer · LED indicators · Hex-pattern body |
| `brio` | Nexus Series | Black (img) | Purification: RO + UV + Alkaline + Copper + Zinc | Copper front panel · LED panel: Power, Purifying, Tank full · Triple Power Technology |
| `atlas` | Atlas | Black, White (img) | Purification: RO + Zinc + Copper + Alkaline | Faceted body · LED panel: Power, Purification, Tank full · 3-in-1 Zinc, Copper, Alkaline |

Each RO product's `specs` = the row above + `Colours` (labels joined by ", ") + `Storage` and `Purification rate` copied from `RO_COMMON_SPECS`. That way cards show 3 meaningful rows. Taglines and descriptions are the builder's own, following the positioning rules.

`PLANS`, exact values:

| slug | name | price | period | note | line | bestFor |
|---|---|---|---|---|---|---|
| `ro-rental` | RO Rental Plan | ₹500 | /month | ₹2,000 refundable security deposit | Rent an RO purifier for ₹500/month, with service and filter changes included while you rent. | Homes, PGs, students and renters who want clean water without a heavy upfront purchase |
| `ro-annual` | RO Annual Service Plan | ₹3,000 | /year | With parts | ₹3,000/year — complete RO servicing including replacement parts. | — |
| `aerixa-annual` | Aerixa Service Plan | ₹3,000 | /year | Spare parts extra | ₹3,000/year — service and maintenance for your Aerixa kitchen chimney, geyser, hob and other Aerixa appliances (spare parts extra). | — |

What each plan includes and excludes:

- **`ro-rental`**
  - includes: `RO purifier fitted at your home`, `Service visits and filter changes during the rental`, `Deposit refunded when the purifier is returned`, `Minimum rental 3 months`
  - excludes: `Damage from misuse or tampering`
- **`ro-annual`**
  - includes: `3 service visits a year`, `Sediment filter, changed once a year`, `Pre-carbon filter, changed once a year`, `Post-carbon filter, changed once a year`, `Copper / Alkaline / Zinc cartridge, changed once a year`
  - excludes: `RO membrane`, `Pump`, `SMPS adaptor`, `UV lamp`, `Solenoid valve`
- **`aerixa-annual`**
  - includes: `Service and maintenance visits`, `Labour for chimney, geyser, hob and other Aerixa appliances`
  - excludes: `Spare parts, filters, motors and heating elements (billed separately)`

- [ ] **Step 1: Write the failing tests**

```ts
// products.test.ts (replace RO-related tests; keep the Aerixa ones)
test('RO range is exactly the 7 real models', () => {
  assert.deepEqual(productsIn('ro').map(p => p.slug),
    ['aqua-grand-plus', 'aqua-veda', 'aquatica', 'ai-qua', 'multipro', 'brio', 'atlas'])
})
test('every RO model has a series, features and a default colour with a photo', () => {
  for (const p of productsIn('ro')) {
    assert.ok(p.series && p.features?.length, p.slug)
    assert.ok(p.colours?.[0]?.image, p.slug)
    assert.equal(p.image, p.colours![0].image, p.slug)
  }
})
test('every colour image exists under public/', () => {
  for (const p of products) for (const c of p.colours ?? []) if (c.image) assert.ok(existsSync(`public${c.image}`), c.image)
})
test('common specs carry warranty and TDS limit', () => {
  const m = Object.fromEntries(RO_COMMON_SPECS.map(s => [s.label, s.value]))
  assert.equal(m['Warranty'], '1 year comprehensive')
  assert.equal(m['Max input TDS'], 'Up to 2,500 ppm')
  assert.equal(RO_COMMON_SPECS.length, 12)
})
test('RO eyebrow shows the series', () => {
  assert.equal(productEyebrow(getProduct('brio')!), 'Nexus Series · sold, fitted and serviced by Bharat Volt')
})
// plans.test.ts
test('three plans with the owner prices', () => {
  assert.deepEqual(PLANS.map(p => [p.slug, p.price, p.period]),
    [['ro-rental', '₹500', '/month'], ['ro-annual', '₹3,000', '/year'], ['aerixa-annual', '₹3,000', '/year']])
  assert.match(PLANS[0].note!, /₹2,000 refundable/)
})
test('annual RO plan names what it excludes', () => {
  assert.deepEqual(PLANS[1].excludes, ['RO membrane', 'Pump', 'SMPS adaptor', 'UV lamp', 'Solenoid valve'])
})
// copy.test.ts — walks src/ with fs.readdirSync(recursive), skips copy.test.ts
test('banned strings never appear in src', () => {
  for (const [file, text] of sources()) for (const b of BANNED) assert.ok(!text.includes(b), `${b} in ${file}`)
})
```

- [ ] **Step 2: Run them and check they fail.** Run: `npm test`. Expected: FAIL. The 7-model assertion fails, `PLANS` is missing, and the banned-string test reports `Aquaneer in src/content/products.ts`.
- [ ] **Step 3: Implement.** Write the content changes, deletions and consumer edits listed under Files.
- [ ] **Step 4: Verify.** Run: `npm test && npm run typecheck && npm run lint`. Expected: all pass.
- [ ] **Step 5: Smoke.** Open `http://localhost:3000/products/brio`.
  - Expected: the cut-out photo renders.
  - `/products/aqua-veda` shows 2 colour tabs (Aqua, Black).
  - `/` renders with no console errors.
- [ ] **Step 6: Commit.** `git commit -am "feat: real RO catalog, service plans; drop per-product 3D"`, plus `git add` for the new files.

---

### Task 3: RO helpers and shared sections

**Files:**
- Create: `src/lib/ro.ts`, `src/lib/ro.test.ts`
- Create: `src/components/ro/colour-photo.tsx`
  - Client component. Shows the photo with a crossfade and a swatch radiogroup.
  - Swatches are 44 px touch targets on mobile, with `aria-label` = colour label.
- Create: `src/components/ro/lineup.tsx`
  - The 7 tiles.
  - Mobile: `snap-x snap-mandatory overflow-x-auto`, tiles at `w-[78%]`.
  - `lg`: a 4-column grid with a 3-column second row.
  - Each tile: photo, name, series, swatches.
  - Clicking a swatch must not navigate. The tile name is the link.
- Create: `src/components/ro/glance-tiles.tsx` (6 tiles from `glanceTiles()`, numbers in the display font at about 48 px desktop / 34 px mobile)
- Create: `src/components/ro/plan-cards.tsx`
  - 3 cards. Price large, period small.
  - Show `bestFor` when present, then the includes (copper tick) and the excludes ("Not included" list).
  - CTA: `<EnquireButton product={planEnquiryLabel(p)}>`. Accepts `order?: Plan['slug'][]`.
- Create: `src/components/ro/compare-table.tsx`
  - Columns: Model (sticky `left-0` with `bg-card`), Series, Purification, Colours, Highlights (first 2 features).
  - Wrapped in `overflow-x-auto`.
  - `RO_COMMON_SPECS` appears above the table as a line: "All models: …storage, rate, TDS, warranty".
- Modify: `src/components/product/product-viewer.tsx` (use `ColourPhoto` + `switchableColours`, and drop the inline stub)

**Interfaces:**
- Consumes: `Product`, `Colour`, `RO_COMMON_SPECS` (Task 2); `Plan`, `PLANS` (Task 2).
- Produces:

```ts
export function switchableColours(p: Product): Colour[]        // colours that have an image
export function otherColours(p: Product): string[]             // labels without image, e.g. ['White','Blue']
export function enquiryLabel(p: Product, colour?: Colour): string   // 'Brio (Black)'; no colour or single colour → 'Brio'
export function planEnquiryLabel(plan: Plan): string           // 'RO Annual Service Plan (₹3,000/year)'
export function glanceTiles(): { value: string; label: string }[]
export function ColourPhoto(props: { p: Product; sizes: string; priority?: boolean; className?: string; onChange?: (c: Colour) => void }): JSX.Element
```

`glanceTiles()` must return exactly `[['7–9','purification stages'],['12–15 L','per hour'],['2,500','max input TDS (ppm)'],['10–15 L','storage'],['24–36 W','power use'],['1 year','comprehensive warranty']]` mapped to `{value,label}`.

- [ ] **Step 1: Write the failing tests**

```ts
test('photo-less colours are not switchable', () => {
  const veda = getProduct('aqua-veda')!
  assert.deepEqual(switchableColours(veda).map(c => c.label), ['Aqua', 'Black'])
  assert.deepEqual(otherColours(veda), ['White', 'Blue'])
})
test('enquiry label names the colour only when there is a choice', () => {
  const brio = getProduct('brio')!, atlas = getProduct('atlas')!
  assert.equal(enquiryLabel(brio, brio.colours![0]), 'Brio')
  assert.equal(enquiryLabel(atlas, atlas.colours![1]), 'Atlas (White)')
})
test('plan enquiry label carries price and period', () => {
  assert.equal(planEnquiryLabel(PLANS[1]), 'RO Annual Service Plan (₹3,000/year)')
  assert.equal(planEnquiryLabel(PLANS[0]), 'RO Rental Plan (₹500/month)')
})
test('glance tiles match the owner specs', () => {
  assert.deepEqual(glanceTiles()[0], { value: '7–9', label: 'purification stages' })
  assert.equal(glanceTiles().length, 6)
})
```

- [ ] **Step 2: Run and check they fail.** Run: `npm test`. Expected: FAIL (`Cannot find module './ro.ts'`).
- [ ] **Step 3: Implement** the helpers, then the five components listed under Files.
  - The product page "Ask price" button passes `enquiryLabel(p, current)`.
- [ ] **Step 4: Verify.** Run: `npm test && npm run typecheck && npm run lint`. Expected: pass.
- [ ] **Step 5: Commit.** `git commit -m "feat: RO lineup, colour photo, glance tiles, plan cards, compare table"`

---

### Task 4: "Inside the purifier": the one 3D section

**Files:**
- Create: `src/lib/stages.ts`, `src/lib/stages.test.ts`
- Create: `src/components/inside/inside-purifier.tsx`
  - Client component, `<section id="inside">`.
  - Its height is `STAGES.length * 70svh`, with a sticky inner panel.
  - `useScroll` progress feeds `stageAt`.
  - Layout:
    - Mobile: the visual on top (`h-[46svh]`) and the active stage's text below.
    - `lg`: the visual on the left at 58% width, and a stage list on the right with the active stage in copper.
  - Heading: "Inside the purifier". Sub-line: "7 to 9 stages, depending on model".
- Create: `src/components/inside/filtration-svg.tsx`
  - The cartridges drawn as rounded rects in stage order inside a shell outline.
  - The active cartridge fill is `var(--copper)`, the others are ink tints.
  - A water band path animates along the tubing with `stroke-dashoffset` from `progress`.
  - Prop: `{ active: number; progress: number }`.
- Create: `src/components/inside/filtration-scene.tsx`
  - The default export is the R3F `Canvas` scene, loaded through `next/dynamic({ ssr: false })` only after an IntersectionObserver with `rootMargin: '100% 0px'` fires.
  - Props: `{ active: number; progress: MotionValue<number>; onReady(): void; onLost(): void }`.
  - Scene contents:
    - A translucent shell: `MeshPhysicalMaterial`, transmission ≈ 0.6, roughness 0.15.
    - 9 capsule cartridges laid out in 3 rows of 3, in stage order.
    - The active cartridge's emissive is lerped to copper.
    - A tube along the path, with a moving emissive band driven by `progress`.
  - Rendering:
    - `frameloop="demand"`, with `invalidate()` on progress change and on each animation frame while the active-emissive lerp is in flight.
    - `dpr={[1, 1.5]}`, `antialias`, `alpha`.
    - A slow idle yaw only while the band animates. No drag.
  - Call `watchContextLoss` from `src/lib/webgl.ts`.
- Decide: if the scene uses `studio.tsx`'s `Studio`, keep it; delete `materials.ts` and anything else unused. Otherwise delete both.

**Interfaces:**
- Consumes: `watchContextLoss` (Task 2, `src/lib/webgl.ts`).
- Produces:

```ts
export const STAGES: { name: string; does: string }[]   // 9, in this order: Pre-filter, Sediment, Carbon, RO membrane, UV, UF, TDS adjuster, Copper, Alkaline and Zinc
export function stageAt(progress: number, n: number): number   // clamps progress to [0,1]; floor(p*n), last stage at p=1
export type Env = { webgl: boolean; reducedMotion: boolean; saveData: boolean; deviceMemory?: number }
export function canUse3D(e: Env): boolean
export function InsidePurifier(): JSX.Element
```

The `does` line for each stage is copy the builder writes, one short clause each (e.g. RO membrane: "removes dissolved salts and heavy metals").

Rendering rule:
- The SVG always renders underneath.
- The canvas fades in over it only after `onReady`.
- On `onLost` the canvas unmounts.

- [ ] **Step 1: Write the failing tests**

```ts
test('stageAt maps progress to a stage and clamps', () => {
  assert.equal(stageAt(0, 9), 0); assert.equal(stageAt(0.5, 9), 4)
  assert.equal(stageAt(1, 9), 8); assert.equal(stageAt(-1, 9), 0); assert.equal(stageAt(2, 9), 8)
})
test('nine stages in order', () => {
  assert.deepEqual(STAGES.map(s => s.name), ['Pre-filter','Sediment','Carbon','RO membrane','UV','UF','TDS adjuster','Copper','Alkaline and Zinc'])
})
test('3D only where it will run well', () => {
  const ok = { webgl: true, reducedMotion: false, saveData: false, deviceMemory: 8 }
  assert.equal(canUse3D(ok), true)
  assert.equal(canUse3D({ ...ok, webgl: false }), false)
  assert.equal(canUse3D({ ...ok, reducedMotion: true }), false)
  assert.equal(canUse3D({ ...ok, saveData: true }), false)
  assert.equal(canUse3D({ ...ok, deviceMemory: 2 }), false)
  assert.equal(canUse3D({ ...ok, deviceMemory: undefined }), true)
})
```

- [ ] **Step 2: Run and check they fail.** Run: `npm test`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `stages.ts`, the SVG, the scene and the section.
- [ ] **Step 4: Verify.** Run: `npm test && npm run typecheck && npm run lint`. Expected: pass.
- [ ] **Step 5: Temporary check page.**
  - Mount `<InsidePurifier />` on `/ro` below the lineup. This is its final place, so it's not throwaway.
  - Load `http://localhost:3000/ro` with playwright-core and scroll through the section. Expected:
    - exactly 1 `<canvas>` after scrolling there, and 0 before
    - the stage text changes from Pre-filter to Alkaline and Zinc
    - with `reducedMotion: 'reduce'` emulated: 0 canvases, and the SVG is visible
- [ ] **Step 6: Commit.** `git commit -m "feat: Inside the purifier stage section, lazy 3D with SVG fallback"`

---

### Task 5: Home page

**Files:**
- Modify: `src/app/page.tsx` (full section order per spec)
- Create: `src/components/home/hero-lineup.tsx`
  - Server component. Three overlapping `next/image` cut-outs: Aquatica Black at left/back, Brio Black at centre/front (`priority`, the LCP image), Atlas Black at right/back.
  - A CSS copper rim glow: a radial gradient of `var(--copper)` at about 18% alpha behind the centre unit.
  - On mobile it shows only the centre unit plus the edges of the side units.
- Create: `src/components/home/aerixa-strip.tsx` (Aerixa categories as photo tiles; one representative product photo per category, picked from `productsIn(c)[0].image`; links to `/products?category=…`)
- Modify: `src/content/site-content.ts` (`roServices` copy without Aquaneer; FAQ "Why are prices not shown" → "Why are purifier prices not shown?" with an answer that points to the plan prices; add an FAQ on rental: deposit, minimum term)

Home order:
1. Hero
2. `Lineup`
3. `GlanceTiles`
4. `InsidePurifier`
5. `PlanCards` (`id="plans"`)
6. `CompareTable`
7. `AerixaStrip` (heading "Also from our showroom: Aerixa kitchen appliances")
8. Why us
9. Services
10. Visit
11. Testimonials
12. FAQ
13. CtaBand

Hero copy:
- Eyebrow: `Jhotwara, Jaipur · RO sale, rental and service`
- H1 is the builder's words, about premium RO without the big-brand price.
- The lead contains the verbatim positioning line.
- CTAs: `EnquireButton` "Ask price on WhatsApp", and outline `Link href="#lineup"` "See all 7 models".

- [ ] **Step 1: Implement** the home page with the order and copy above.
- [ ] **Step 2: Verify.** Run: `npm test && npm run typecheck && npm run lint`. Expected: pass.
- [ ] **Step 3: Screenshot** `/` at 390×844 and 1366×860 (full page) with playwright-core. Check against the spec:
  - Only ink and copper appear in the UI chrome.
  - The hero shows photos and no canvas.
  - 1 canvas appears only after scrolling to `#inside`.
  - No horizontal page overflow: `document.documentElement.scrollWidth === innerWidth`.
- [ ] **Step 4: Commit.** `git commit -m "feat: RO launch home page"`

---

### Task 6: Model page, /ro, /services, /products, nav, redirects

**Files:**
- Modify: `src/app/products/[slug]/page.tsx`. For `p.brand === 'RO'`:
  - The viewer shows `ColourPhoto`, with `otherColours` as "Also in …" text.
  - A highlights strip from `features` (large lines).
  - Specifications = `p.specs` + `RO_COMMON_SPECS` (deduped by label, common rows last).
  - A "Filter life and plans" block linking to `/ro#plans`.
  - Related = the other RO models.
  - JSON-LD keeps `InStoreOnly`, with `brand.name` = `p.series`.
  - Aerixa pages are unchanged apart from photo-only.
- Modify: `src/app/ro/page.tsx`
  - Order: hero (photo, `ColourPhoto` of Aqua Grand+), `Lineup`, `InsidePurifier`, `PlanCards` (`id="plans"`), RO service for any brand, STEPS, CtaBand.
  - Metadata description with no old names.
- Modify: `src/app/services/page.tsx` (add `<PlanCards order={['aerixa-annual','ro-annual','ro-rental']} />` above the services grid)
- Modify: `src/app/products/page.tsx` (lead and metadata copy)
- Modify: `src/config/nav.ts` (`RO service` → `RO purifiers`)
- Modify: `next.config.ts` (permanent redirects: `/products/bharatvolt-aquaneer`, `/products/bharatvolt-aquaneer-pro`, `/products/bharatvolt-aquaneer-copper`, `/products/aqua-royal-blue-ro-cabinet` → `/ro`)
- Modify: `src/content/products.test.ts` (nav test, if one asserts the old label)

**Interfaces:**
- Consumes: everything produced by Tasks 2–4.

- [ ] **Step 1: Write the failing test.** Add to `products.test.ts`: `assert.ok(NAV.some(n => n.name === 'RO purifiers' && n.href === '/ro'))`.
- [ ] **Step 2: Run and check it fails.** Run: `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** the edits listed under Files.
- [ ] **Step 4: Verify.**
  - Run: `npm test && npm run typecheck && npm run lint`. Expected: pass.
  - Then run `curl -s -o /dev/null -w "%{http_code} %{redirect_url}" http://localhost:3000/products/bharatvolt-aquaneer`. Expected: `308 http://localhost:3000/ro`.
  - Repeat the curl for the cabinet slug.
- [ ] **Step 5: Screenshot** `/ro`, `/products/aqua-veda` and `/services` at 390 and 1366.
  - Expected: Aqua Veda shows 2 swatches and the text "Also in White, Blue".
  - The plan cards show ₹500/month, ₹3,000/year, ₹3,000/year.
- [ ] **Step 6: Commit.** `git commit -m "feat: RO model pages, /ro and services with plans, redirects"`

---

### Task 7: Production verification and audit

**Files:**
- Create: `scripts/verify-site.mjs` (playwright-core against `http://localhost:3100`; no app code changes unless a check fails)

- [ ] **Step 1: Build and serve.**
  - Run: `npx next build --webpack && npx next start -p 3100` (background). Expected: the build succeeds.
  - If the build complains about the running dev server's `.next`, stop dev, build, and restart dev after.
- [ ] **Step 2: Bundle check.** `verify-site.mjs` loads `/` and `/ro` at 390×844, collects every JS response body before any scroll, and asserts that none contains `WebGLRenderer`.
  - It then scrolls to `#inside` and asserts that a response containing `WebGLRenderer` arrives, and that `document.querySelectorAll('canvas').length === 1`.
- [ ] **Step 3: Layout check.** For `/`, `/ro`, `/products/brio`, `/products/aqua-veda` and `/services`, at 390 and 1366:
  - assert `scrollWidth <= innerWidth`
  - the compare table wrapper has `scrollWidth > clientWidth` at 390
  - the first column has `position: sticky`
  - save the screenshots to the scratchpad and review them
- [ ] **Step 4: Lighthouse mobile.**
  - Run `npx lighthouse http://localhost:3100/ --preset=perf --form-factor=mobile --quiet --chrome-flags="--headless" --output=json --output-path=<scratch>/lh-home.json` with `CHROME_PATH` set to the cached chromium-1255.
  - Repeat for `/ro` and `/products/brio`.
  - Expected: performance ≥ 90 and LCP < 2500 ms on each.
  - If a page misses, fix the cause (image size or priority, a client component that could be a server component), then re-run.
- [ ] **Step 5: Security and dependency audit.**
  - `npm audit --omit=dev`: expected 0 high/critical, or a listed reason.
  - Confirm the headers in `next.config.ts` are unchanged (curl `-I` on :3100 shows `X-Content-Type-Options`, `Strict-Transport-Security`).
  - Confirm `assets/ro-posters/` is not served: `curl :3100/assets/ro-posters/brio-black.jpg` → 404.
  - Confirm no new client env vars.
- [ ] **Step 6: Stop :3100 and commit** the verification script. `git commit -m "chore: production verification script for RO launch site"`
