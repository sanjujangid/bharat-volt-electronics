# Aerixa catalog, realistic 3D models and RO service — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the invented catalog with Aerixa's real lineup (Bharat Volt is an authorised dealer), show every product family as a realistic 3D model built to match the photos, and add RO sales and service as the main line of work.

**Architecture:** One typed catalog (`src/content/products.ts`) where each product carries a `visual` that describes its 3D form. `modelSpec(visual)` turns that into metric dimensions (pure, unit-tested). The R3F scene picks a model component per family. Real photos (permission confirmed) show on cards; the 3D model shows in the hero, on product pages and in the RO section.

**Tech Stack:** Next 16.5 (webpack dev), React 19, Tailwind v4, three 0.187 + @react-three/fiber 9 (no drei), node:test.

**Spec:** the decisions in chat on 2026-12-09, recorded in memory `aerixa-dealer-and-ro-service`. Source data: https://aerixa.in/collection (crawled; copy in the session scratchpad).

## Global Constraints

- No prices anywhere: remove `price`, `mrp`, `offPct`, `inr()` usage for products. The call to action is "Ask price on WhatsApp".
- Product names, taglines, descriptions and spec rows are copied from aerixa.in. Never invent models, wattages or warranties.
- RO is shown as a multi-brand service (sales, installation, AMC, filter and membrane change, repair) with a generic, unbranded RO model. No RO brand names or prices.
- Every Aerixa chimney is matt black with black glass. Hobs are black toughened glass with brass burners.
- 3D realism: no faceted or low-poly silhouettes (rounded geometry with ≥4 bevel segments, ≥48 radial segments on round parts), PBR materials with roughness variation, soft studio reflections, contact shadow. Only one canvas per page.
- Keep the copy rules from `docs/brand-guidelines.md`: no exclamation marks, no hype, sentence case, no trailing periods on labels.
- Photos are served from `public/products/<slug>.<ext>` with the original file kept as-is.

## Review Focus

- A product slug from the old catalog (e.g. `/products/aerixa-ss-trio`) is visited from a shared link → 404 page, not a crash. (Task 1 test: `getProduct('aerixa-ss-trio')` is undefined; the page calls `notFound()`.)
- A product whose `image` path is missing on disk → the card falls back to the 3D/SVG visual instead of a broken image. (Task 1 test: every `image` exists under `public/`.)
- WebGL unavailable or the context is lost on a phone → the photo shows (not an empty box). (Task 3: the stage fallback renders `ProductMedia`.)
- A category filter in the URL that no longer exists (`/products?category=gas-stoves`) → shows all products. (Task 1: `categories` lookup falls back to undefined.)
- A WhatsApp enquiry message built for a product without a price → no "₹0" or "undefined" text. (Task 1 test on `buildWhatsAppMessage` with a new product name.)

---

### Task 1: Real catalog, photos, price removal

**Files:**
- Modify: `src/content/products.ts` (rewrite data and types)
- Create: `public/products/*` (20 photos from aerixa.in, renamed to the product slug)
- Create: `src/content/products.test.ts`
- Modify: `src/components/product/product-card.tsx`, `src/app/page.tsx`, `src/app/products/page.tsx`, `src/app/products/[slug]/page.tsx`, `src/app/warranty/page.tsx`, `src/components/home/hero-showcase.tsx`, `src/components/layout/footer.tsx` (consumers)

**Interfaces:**
- Produces:
  - `type CategorySlug = 'chimneys' | 'hobs' | 'induction' | 'geysers' | 'small-appliances'`
  - `type Visual = ChimneyVisual | HobVisual | InductionVisual | GeyserVisual | AirFryerVisual | ROVisual`
    - `ChimneyVisual = { kind: 'chimney'; form: 't' | 'curved' | 'vertical' | 'pyramid' | 'ductless'; glassPanels: 0 | 1 | 3; width: 60 | 75 | 90 }`
    - `HobVisual = { kind: 'hob'; burners: 4; support: 'square' | 'ring' }`
    - `InductionVisual = { kind: 'induction' }`
    - `GeyserVisual = { kind: 'geyser'; form: 'instant' | 'tank' | 'diamond' | 'cylinder' }`
    - `AirFryerVisual = { kind: 'airfryer' }`, `ROVisual = { kind: 'ro' }`
  - `type Product = { slug; name; category: CategorySlug; tagline: string; description: string; sizes?: string; specs: { label: string; value: string }[]; image?: string; visual: Visual }`
  - `products`, `categories`, `getProduct(slug)`, `productsIn(c)` keep their names
- Mapping (photo → slug → visual):

| Product | Photo | visual |
|---|---|---|
| AETHER AC BLDC | AETHER_AC_BLDC.jpeg | chimney t, 0, 90 |
| KAGU Premium Series | KAGU_AC_BLDC.jpeg | chimney curved, 1, 90 |
| VAYU AC BLDC | YAYU_AC_BLDC.jpeg | chimney vertical, 3, 90 |
| VENTO AC BLDC | VENTO_AC_BLDC.jpeg | chimney vertical, 1, 90 |
| OYA AC BLDC | OYA_AC_BLDC.webp | chimney t, 0, 60 |
| LUMIRA AC BLDC | LUMIRA_DUCKLESS_CHIMNEY.webp | chimney ductless, 1, 60 |
| IK 60 (AC) | IK_60_AC.jpeg | chimney pyramid, 0, 60 |
| CHETAK (BLDC) | CHETAK_BLDC.webp | chimney t, 0, 90 |
| NOVA AC BLDC | NOVA_AC_BLDC.webp | chimney curved, 1, 75 |
| SONIC (BLDC) | SONIC_BLDC.webp | chimney t, 0, 90 |
| Aerixa Brass Hob | Burner_2.jpeg | hob 4, ring |
| Aerixa Premium 4-Burner Hob | Burner.jpeg | hob 4, square |
| LUMINA Induction | Induction.webp (product) | induction |
| AETHER / OYA Geyser | AETHER.jpeg / OYA.jpeg | geyser instant |
| KAGU / LUMIRA Geyser | KAGU.jpeg / LUMIRA.jpeg | geyser tank |
| KEPA Storage Geyser | KEPA.jpeg | geyser diamond |
| OSMOS Storage Geyser | OSMOS.webp | geyser cylinder |
| AERIXA Air Fryer | AIRFRYIER.webp | airfryer |

- [ ] **Step 1: Write failing tests** in `src/content/products.test.ts`: `slugs are unique`; `every category has at least one product`; `every image exists under public/` (`fs.existsSync('public' + p.image)`); `no product has price or mrp` (`!('price' in p)`); `old slug aerixa-ss-trio is gone`; `chimney count is 10, hob count 2, geyser count 6`; and in `src/lib/enquiry/enquiry.test.ts` `buildWhatsAppMessage for a catalog product has no ₹ or undefined`.
- [ ] **Step 2:** `npm test` → the new tests fail.
- [ ] **Step 3:** Copy the photos to `public/products/<slug>.<ext>`, rewrite `products.ts` from the collection text, and update consumers: `Price` becomes the line "Price on enquiry"; the home category tiles show the model count only; product JSON-LD drops `offers.price` (keep `availability: InStoreOnly`, no price); the spec table drops the Price/MRP rows; the warranty page lists products without a warranty column and says the warranty follows Aerixa's warranty card; `ProductMedia` prefers `image`.
- [ ] **Step 4:** `npm test && npm run typecheck && npm run lint` → all pass.
- [ ] **Step 5:** Commit `feat: real Aerixa catalog with photos, price on enquiry`.

### Task 2: modelSpec for every family

**Files:** Modify `src/lib/model-spec.ts`, `src/lib/model-spec.test.ts`

**Interfaces:**
- Consumes: `Visual` from Task 1.
- Produces: `modelSpec(v: Visual): Spec` where `Spec` is a union with a `kind` per family and metric fields: chimney `{ width, depth: 0.5, form, glassPanels, ductHeight }`; hob `{ width: 0.74, depth: 0.52, burners: Burner[], support }`; induction `{ width: 0.28, depth: 0.36 }`; geyser `{ form, width, height, depth }`; airfryer `{ radius: 0.15, height: 0.32 }`; ro `{ width: 0.38, height: 0.5, depth: 0.28, stages: 3 }`.
- [ ] **Step 1: Failing tests:** chimney width `60→0.6, 75→0.75, 90→0.9`; each form passes through; hob burners stay inside the top with a 3 cm margin and don't overlap (keep the existing assertion style); geyser `cylinder` is taller than `instant`; ro `stages === 3`.
- [ ] **Step 2:** run → fail. **Step 3:** implement. **Step 4:** run → pass. **Step 5:** commit `feat: model specs for all product families`.

### Task 3: Realism foundation (studio, materials, geometry helpers)

**Files:**
- Create: `src/components/three/studio.tsx` (environment + lights + contact shadow)
- Create: `src/components/three/materials.ts` (`useMaterials()`)
- Create: `src/components/three/geometry.ts` (`roundedBox(w,h,d,r)` with 6 segments; `roundedPanel(w,h,r,depth,bevel)` via `ExtrudeGeometry` with a bevel; `lathe(points)` with 64 segments)
- Modify: `src/components/three/product-scene.tsx` (use the above, dispatch by `spec.kind`), `src/components/three/product-stage.tsx` (fallback = photo when `image`, else SVG)

**Interfaces:**
- Produces: `useMaterials()` returns `{ matteBlack, blackGlass, steel, brass, castIron, whiteABS, chrome, ledWarm, ledCopper, display, flame, clearAcrylic, waterTint }`; geometry helpers as named above; `<Studio/>`.
- Values: renderer `toneMapping = ACESFilmic`, `toneMappingExposure = 1.05`, `dpr [1, 2]`; environment = PMREM of a custom scene with three rect softboxes (key 2.4 at top-left, fill 0.8 at right, strip 1.6 behind) instead of `RoomEnvironment`. Matte black: `color #111214, roughness 0.55, metalness 0.2` plus a 256² canvas noise `roughnessMap` (±0.06). Black glass: `MeshPhysicalMaterial color #050506, roughness 0.04, clearcoat 1, envMapIntensity 0.9`. Contact shadow: a 512² radial-plus-blur canvas texture at 0.5 opacity, scaled to the model footprint from `spec`.
- [ ] **Step 1:** Implement, then render the existing chimney and hob with the new materials. **Step 2:** Screenshot `/products/<chimney>` with the cached Chromium (see memory `local-screenshots-use-cached-chromium`) and confirm no faceting on edges and no grey-mirror glass. **Step 3:** typecheck + lint. **Step 4:** commit `feat: studio lighting and PBR materials for 3D`.

### Task 4: Chimney models (5 forms)

**Files:** Create `src/components/three/models/chimney.tsx`; remove the chimney code from `product-scene.tsx`.

**Interfaces:** Consumes `ChimneySpec`, `useMaterials`, geometry helpers. Produces `<Chimney s={ChimneySpec} />`.
- Shapes to match the photos: `t` = slim matt-black hood box (rounded 8 mm) with a black glass top strip, a control strip with a lit digit display, two LED strip lights underneath, and a tall rectangular duct cover. `curved` = an arched black glass canopy (`ExtrudeGeometry` along an arc, 6 mm thick) over a steel filter tray, with a tapered duct cover. `vertical` = a near-vertical glass face (8° tilt) split into `glassPanels` bands with fine seams, a bottom filter lip, and a duct cover. `pyramid` = a black frustum with a 64-segment rounded edge, a front lip with 5 buttons and a duct. `ductless` = a square black glass box (rounded corners 40 mm), a short round collar on top, and two downlights.
- Subtle "AERIXA" mark on the duct cover: a canvas-text texture at 25% opacity (permission confirmed).
- [ ] **Step 1:** Implement. **Step 2:** Screenshot all 10 chimney pages next to their photos and fix silhouette mismatches. **Step 3:** typecheck + lint + test. **Step 4:** commit `feat: chimney models matching Aerixa designs`.

### Task 5: Hob and induction models

**Files:** Create `src/components/three/models/hob.tsx`, `src/components/three/models/induction.tsx`.
- Hob: a black glass top with a thin steel side frame, 4 brass burners (lathe, with port holes as a normal-detail ring), and supports `square` (cast iron, 4 bars per burner in a square frame) or `ring` (a steel drip tray plus 4 thin bars). Knobs on the front face, a lit blue flame, and the existing Parts toggle (top, burners, supports).
- Induction: a 4 mm black crystal glass slab on a black body with a printed circle ring, a red 7-segment display texture showing "1800", and touch icons as an emissive texture.
- [ ] Implement → screenshot both hob pages and the induction page → typecheck/lint → commit `feat: hob and induction models`.

### Task 6: Geyser and air fryer models

**Files:** Create `src/components/three/models/geyser.tsx`, `src/components/three/models/airfryer.tsx`.
- Geyser `instant`: a white ABS rounded capsule (extruded rounded rect with a large bevel) with a grey vertical accent panel and two chrome pipes. `tank`: a white rounded vertical box with a front display and knob. `diamond`: a rounded square rotated 45° with a sage panel. `cylinder`: a lathe cylinder with grey end bands, a dial and red/green pipe caps.
- Air fryer: a lathe body in black gloss, a copper top ring (matching the photo), a front basket handle with a copper button.
- [ ] Implement → screenshot the 6 geyser pages and the air fryer page → typecheck/lint → commit `feat: geyser and air fryer models`.

### Task 7: RO model, RO section and page

**Files:**
- Create: `src/components/three/models/ro.tsx`, `src/app/ro/page.tsx`, `src/components/home/ro-section.tsx`
- Modify: `src/config/nav.ts` (add `{ name: 'RO service', href: '/ro' }` after Products), `src/content/site-content.ts` (`roServices` list: sales and installation, AMC, filter and membrane change, repair, TDS check), `src/app/page.tsx` (RO section directly after the hero), `src/app/sitemap.ts`

**Interfaces:** Produces `<RO />` (generic wall-mount purifier: white body, smoked clear front window showing 3 filter cartridges and a membrane housing, a chrome tap, a small status LED, no brand).
- RO page: hero with the 3D RO (`ProductStage` with `visual: { kind: 'ro' }`), the service list, "We service all major brands" (no brand names), and a WhatsApp enquiry `product="RO service"`.
- [ ] **Step 1:** Add a test in `products.test.ts`: `nav has /ro and sitemap includes /ro`. **Step 2:** fail → implement → pass. **Step 3:** screenshot home and `/ro`. **Step 4:** commit `feat: RO service section and 3D purifier`.

### Task 8: Hero, final verification

**Files:** Modify `src/components/home/hero-showcase.tsx` (tabs: `Chimney` → KAGU, `Hob` → Premium 4-Burner, `RO` → generic RO; drop the price line, show the tagline).
- [ ] **Step 1:** `npm test && npm run typecheck && npm run lint && npx next build --webpack` → all pass and the 3D chunks stay lazy.
- [ ] **Step 2:** Full screenshot pass in dark, light and mobile; compare each model page to its photo.
- [ ] **Step 3:** `npm audit --omit=dev` → 0 vulnerabilities. Update `docs/brand-guidelines.md` (dealer line, RO, the product imagery section).
- [ ] **Step 4:** commit `feat: hero shows chimney, hob and RO`.
