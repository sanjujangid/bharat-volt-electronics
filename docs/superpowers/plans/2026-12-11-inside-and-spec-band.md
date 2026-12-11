# "Inside the purifier", spec band, colour, theme, icons and mobile menu: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the pinned 3D "Inside the purifier" section with three self-playing chapter cards, and replace the six glance tiles with a dark spec band that leads with one hero number. Remove three.js from the project. Move every colour token to OKLCH with WCAG contrast enforced by tests, make the theme follow the system by default, give the installed app proper Android and iOS icons, and make the mobile menu behave like a native one.

**Architecture:**
- Content lives in pure, tested modules:
  - `STAGE_GROUPS` in `src/lib/stages.ts`
  - `specStats()` in `src/lib/ro.ts`
  - `countAt()` in a new `src/lib/count.ts`
  - colour maths in `src/lib/color.ts` (tested against `globals.css`)
  - theme rules in `src/lib/theme.ts`
  - menu rules in `src/lib/menu-history.ts`
- Two client components render it with framer-motion `whileInView` / `useInView`. Server HTML always carries the final text and numbers; motion only adds a drawn line, staggered chips and a count-up.

**Tech stack:** Next.js 16.5.1 (`--webpack`), React 19, Tailwind 4, framer-motion 12.43, node:test (type stripping), playwright-core with the cached Chromium for browser checks.

**Spec:** `docs/superpowers/specs/2026-12-11-inside-and-spec-band-design.md`

## Global constraints

- **Motion:** framer-motion only, no new dependencies. Remove `three`, `@react-three/fiber` and `@types/three`.
- **Colours:** two only, ink (`--ink`) and copper. On the ink band, accents use `text-copper-light` (readable on near-black in both themes).
- **No pinned or sticky section, no scroll-jacking.**
- **Server HTML must contain every word and every final number.** No `opacity: 0` on text in SSR markup; only the water line and chips may start hidden.
- **Reduced motion:** the line is drawn, chips are shown, and numbers are final, all without animation.
- **Line endings:** files are CRLF in the working tree. Normalise `\r\n` before string replacement.
- **Git:**
  - Ask the user before every git command.
  - Commits carry no Co-Authored-By line.
  - Work on branch `develop`.
- **Colour format:** every colour token is `oklch(...)`. Exception: the `themeColor` meta and manifest colours stay hex, because some browsers ignore oklch there.
- **WCAG level:** 2.2 AA everywhere, AAA 7:1 for body text. The pairs are in Task 4.
- **Mobile tap targets:** ≥ 48 px for menu rows and theme options (Android 48 dp, iOS 44 pt).
- **Builds:** `npx next build --webpack`, `npx next dev --webpack`.
- **Commands:** tests are `npm test`, typecheck is `npm run typecheck`, lint is `node node_modules/eslint/bin/eslint.js src` (`npx eslint` fails in this shell).

## Review focus

1. **No-JS / before-hydration:** `/` and `/ro` server HTML shows all three card titles, every stage chip and every final spec number ("12–15", "2,500").
2. **Narrow phones (360 px):** no spec number or unit wraps onto two lines, and the page never scrolls sideways.
3. **Band already in view on load** (deep link, short screen): numbers stay final, with no flash to 0 and no count-up.
4. **Reduced motion:** no animation at all; everything is shown complete.
5. **Count-up values:** ranges count both ends, and separators stay. The final frame equals the source string exactly ("2,500", not "2500").
6. **Theme flash on first load:** a first-time visitor with a light-mode phone gets light from the first paint, and dark-mode gets dark. Checked in Task 5 Step 5.
7. **Menu on a real device:** the owner sees the menu close only from ×, and emulation cannot reproduce it. Task 7's touch checks run on `/` and `/faq`, and the owner confirms on their phone.
8. **Contrast on non-token colours:** Tailwind opacity classes such as `text-white/70` on the footer and band are not covered by the token test. Task 8's Lighthouse run must report the color-contrast audit as passing.

---

### Task 1: Content and count helper

**Files:**
- Modify: `src/lib/stages.ts`, `src/lib/stages.test.ts`
- Modify: `src/lib/ro.ts`, `src/lib/ro.test.ts`
- Create: `src/lib/count.ts`, `src/lib/count.test.ts`

**Interfaces:**
- Produces:
  - `STAGE_GROUPS: { title: string; line: string; stages: string[] }[]`
  - `specStats(): { value: string; unit: string; label: string }[]`, where index 0 is the hero stat
  - `countAt(value: string, t: number): string`

- [ ] **Step 1: Write the failing tests**

`src/lib/stages.test.ts` (add):

```ts
test('three jobs cover all nine stages, in order, once each', () => {
  assert.deepEqual(STAGE_GROUPS.map(g => g.title), ['Catches the dirt', 'Makes it safe', 'Gives back taste'])
  assert.deepEqual(STAGE_GROUPS.flatMap(g => g.stages), STAGES.map(s => s.name))
  assert.equal(STAGE_GROUPS[0].line, 'Sand, rust, silt, chlorine and bad smell.')
  assert.equal(STAGE_GROUPS[1].line, 'Dissolved salts, heavy metals, bacteria and viruses.')
  assert.equal(STAGE_GROUPS[2].line, 'The right minerals, a trace of copper and a softer taste.')
})
```

`src/lib/ro.test.ts`: replace the `glanceTiles` test with:

```ts
test('spec band stats match the owner specs, hero first', () => {
  assert.deepEqual(specStats(), [
    { value: '7–9', unit: 'stages', label: 'Purification stages' },
    { value: '12–15', unit: 'L/hr', label: 'Purification rate' },
    { value: '2,500', unit: 'ppm', label: 'Max input TDS' },
    { value: '10–15', unit: 'L', label: 'Storage tank' },
    { value: '24–36', unit: 'W', label: 'Power use' },
    { value: '1', unit: 'year', label: 'Comprehensive warranty' },
  ])
})
```

`src/lib/count.test.ts`:

```ts
test('final frame is the source string exactly', () => {
  for (const v of ['7–9', '12–15', '2,500', '10–15', '24–36', '1']) assert.equal(countAt(v, 1), v)
})
test('ranges count both ends from zero', () => {
  assert.equal(countAt('12–15', 0), '0–0')
  assert.equal(countAt('12–15', 0.5), '6–8')
})
test('separators survive mid-count', () => {
  assert.equal(countAt('2,500', 0.5), '1,250')
  assert.equal(countAt('2,500', 0.1), '250')
})
test('t is clamped to [0, 1]', () => {
  assert.equal(countAt('24–36', 2), '24–36')
  assert.equal(countAt('24–36', -1), '0–0')
})
```

- [ ] **Step 2: Run `npm test`**

Expected: FAIL. The cause is missing exports `STAGE_GROUPS`, `specStats` and module `count.ts`, not a typo.

- [ ] **Step 3: Implement**
  - `STAGE_GROUPS` in `stages.ts`, using the spec's titles, lines and stage names.
  - `specStats()` in `ro.ts`, replacing `glanceTiles()`. Keep `glanceTiles` until Task 2 removes its last user, so typecheck stays green.
  - `countAt` in `count.ts`. Replace each integer in the string with `Math.round(n * clamp(t))` and keep the original grouping: re-insert `,` thousands separators only when the source number had them.

- [ ] **Step 4: Run `npm test`**

Expected: PASS, whole suite green.

- [ ] **Step 5: Ask the user, then commit:** `feat: stage groups, spec stats and count-up helper`

### Task 2: Spec band

**Files:**
- Create: `src/components/ro/spec-band.tsx` (client)
- Delete: `src/components/ro/glance-tiles.tsx`
- Modify: `src/app/page.tsx:55-59` (the "At a glance" `Section`)
- Modify: `src/lib/ro.ts`, removing `glanceTiles`

**Interfaces:**
- Consumes: `specStats()` and `countAt()` from Task 1
- Produces: `SpecBand(): JSX.Element`

- [ ] **Step 1: Build `SpecBand`**
  - **Layout:**
    - A full-bleed `bg-ink text-white` section with the heading "What every model gives you".
    - The hero stat (`specStats()[0]`) in very large type (about 96 px on desktop, 72 px on phones), with its unit and label.
    - The other five stats in a grid: `grid-cols-2` on phones, `lg:grid-cols-3`.
    - The footnote "Approximate figures; your technician sets the purifier to your water."
  - **Each card:** a lucide icon in `text-copper-light`. Icons are a builder's choice; available: Gauge, Droplets, Cylinder, Zap, ShieldCheck, Layers. The value and unit share a line with `whitespace-nowrap`, the unit at about 45% of the number's size. The label goes below in sentence case.
  - **Count-up:**
    - Render `value` on the server.
    - On the client, `useInView(ref, { once: true, amount: 0.4 })`. When it becomes true and the band was *not* already in view at mount and motion is allowed, run framer's `animate(0, 1, { duration: 1 })` and show `countAt(value, t)`.
    - Otherwise leave the final value.
    - Use `tabular-nums` so widths don't jump.
  - **Page:** replace the "At a glance" `Section` in `page.tsx` with `<SpecBand />`, without the `Reveal` wrapper.

- [ ] **Step 2: Remove `glance-tiles.tsx` and `glanceTiles`**, then run `npm test`, `npm run typecheck` and lint.

Expected: all green.

- [ ] **Step 3: Browser check** with the dev server and playwright-core at 360, 390 and 1280 px:
  - `curl -s localhost:3000/ | grep -c "2,500"` ≥ 1 (server HTML has final numbers).
  - No element inside the band wraps: each value+unit line's `getClientRects().length === 1`.
  - `scrollWidth <= innerWidth`.
  - Mid-scroll, the numbers are counting up.
  - Reduced motion (`emulateMedia({ reducedMotion: 'reduce' })`) shows final numbers immediately.
  - Screenshot at 390 and 1280 px, light and dark theme.

- [ ] **Step 4: Ask the user, then commit:** `feat: spec band with hero stat and count-up`

### Task 3: "9 stages, 3 jobs", and three.js out

**Files:**
- Rewrite: `src/components/inside/inside-purifier.tsx` (keep the export name `InsidePurifier`, `id="inside"`, `aria-labelledby="inside-title"`, so `src/app/page.tsx` and `src/app/ro/page.tsx` do not change)
- Delete:
  - `src/components/inside/filtration-scene.tsx`, `filtration-svg.tsx`, `studio.tsx`, `layout.ts`
  - `src/components/three/geometry.ts`
  - `src/lib/webgl.ts`, `src/lib/webgl.test.ts`
- Modify: `src/lib/stages.ts` and `stages.test.ts`, removing `stageAt`, `Env`, `canUse3D` and their tests
- Modify: `package.json` / `package-lock.json` via `npm uninstall three @react-three/fiber @types/three`

**Interfaces:**
- Consumes: `STAGE_GROUPS` and `STAGES` (Task 1)
- Produces: `InsidePurifier(): JSX.Element`, with no props

- [ ] **Step 1: Rewrite `InsidePurifier`**
  - **Section:** a normal section, not pinned, with a `bg-card` border. Header "Inside the purifier", lead "7 to 9 stages, depending on model. Here is what they do."
  - **Cards:** three, `lg:grid-cols-3`, stacked on phones. Each card has:
    - the number `01`/`02`/`03` in `text-copper` mono
    - the title as `h3`
    - the line
    - the stage chips (`ul` of `li`, chip = rounded border, small text)
  - **Water line:** a copper SVG beside the stack on phones (vertical) and above the grid on desktop (horizontal). Its segment per card is a `motion.path` with `initial={{ pathLength: 0 }}`, `whileInView={{ pathLength: 1 }}` and `viewport={{ once: true, amount: 0.5 }}`.
  - **Chips:** a `motion.li` stagger of 0.08 s after the line, starting at `opacity: 0.0001` not 0 (keeps the text in the accessibility tree). Card titles and lines are plain elements, never animated.
  - **Reduced motion:** with `useReducedMotion()`, render the paths at `pathLength: 1` and chips at full opacity with no `initial`.

- [ ] **Step 2: Delete the 3D files**, remove `stageAt` / `Env` / `canUse3D` and their tests, and run `npm uninstall three @react-three/fiber @types/three`.

Then run `grep -rn "three\|webgl\|canUse3D\|stageAt" src` → no hits outside comments.

- [ ] **Step 3: Run `npm test`, `npm run typecheck` and lint**

Expected: all green. The suite count drops by the removed `stageAt`, `canUse3D` and `webgl` tests.

- [ ] **Step 4: Ask the user, then commit:** `feat: Inside the purifier as three jobs; remove three.js`

### Task 4: OKLCH colour tokens, checked against WCAG

**Files:**
- Create: `src/lib/color.ts`, `src/lib/color.test.ts`
- Modify:
  - `src/app/globals.css` (`:root` and `.dark` token blocks)
  - `docs/brand-guidelines.md` (colour section)
  - `src/content/products.ts` (colour `swatch` values)

**Interfaces:**
- Produces:
  - `parseOklch(s: string): { l: number; c: number; h: number; a: number }`
  - `oklchToRgb(o): [number, number, number]` (sRGB 0–1, gamut-clipped)
  - `contrast(fg: string, bg: string): number`: WCAG 2 ratio. `fg` may carry alpha and is composited over `bg`.
  - `readTokens(css: string, block: ':root' | '.dark'): Record<string, string>`

- [ ] **Step 1: Write the failing tests** in `src/lib/color.test.ts`:
  - **Known values:**
    - `contrast('oklch(1 0 0)', 'oklch(0 0 0)')` ≈ 21 (±0.05)
    - `contrast('oklch(1 0 0)', 'oklch(1 0 0)')` = 1
    - `parseOklch('oklch(0.62 0.15 45 / 0.4)')` → `{ l: 0.62, c: 0.15, h: 45, a: 0.4 }`
  - **Every token is OKLCH:** for both blocks of `globals.css`, every colour token value starts with `oklch(`. No `#` and no `rgb(` remain in either block.
  - **The pairs, in both themes**, each as `[fgToken, bgToken, min]`:

```ts
const PAIRS: [string, string, number][] = [
  ['foreground', 'background', 7], ['foreground', 'card', 7],
  ['soft-foreground', 'background', 4.5], ['soft-foreground', 'card', 4.5],
  ['muted-foreground', 'background', 4.5], ['muted-foreground', 'card', 4.5], ['muted-foreground', 'secondary', 4.5],
  ['primary-foreground', 'primary', 4.5], ['primary-foreground', 'primary-hover', 4.5],
  ['copper', 'background', 4.5], ['copper', 'card', 4.5],
  ['copper-light', 'ink', 4.5], ['destructive', 'background', 4.5],
  ['ring', 'background', 3], ['input', 'background', 3], ['input', 'card', 3],
]
```

The ink band's white text is checked as `contrast('oklch(1 0 0)', ink) >= 7`.

- [ ] **Step 2: Run `npm test`**

Expected: FAIL, because `color.ts` is missing and the token blocks still hold hex values.

- [ ] **Step 3: Implement `color.ts`**
  - Conversion: OKLCH → OKLab → linear sRGB (Björn Ottosson's matrices) → clip to 0–1. Relative luminance uses the linear values; ratio is `(L1 + 0.05) / (L2 + 0.05)`.
  - `readTokens` parses `--name: value;` lines inside the named block and drops trailing comments.
- [ ] **Step 4: Convert every hex and `rgb()` token in both blocks to its OKLCH equivalent**
  - Round to L 3 decimals, C 3 decimals, H 1 decimal, and keep alphas.
  - Only for pairs that still fail, lower L (light theme) or raise L (dark theme) in 0.01 steps until they pass. Record each nudged token in a comment: `/* nudged for WCAG: was … */`.
  - Expected fix: `--input` in both themes, currently about 1.4:1.
- [ ] **Step 5: Convert the other colour values**
  - The brand doc's colour table and the product `swatch` hexes become OKLCH too. Swatches are decorative, so they need no contrast pair.
- [ ] **Step 6: Run `npm test`, typecheck and lint**

Expected: all green.

Then screenshot `/`, `/ro` and a product page in both themes at 390 px next to the previous screenshots. Expected: no visible change apart from darker input borders.
- [ ] **Step 7: Ask the user, then commit:** `feat: OKLCH colour tokens with WCAG contrast checks`

### Task 5: Theme: light, dark, system (system by default)

**Files:**
- Modify:
  - `src/lib/theme.ts`
  - `src/components/layout/theme-toggle.tsx`
  - `src/components/layout/header.tsx` (mobile Sheet gets the radiogroup)
  - `src/app/layout.tsx:26-32` (`viewport.themeColor`, `<html>` class, script)
- Create: `src/lib/theme.test.ts`

**Interfaces:**
- Produces:
  - `type ThemePref = 'light' | 'dark' | 'system'`
  - `resolveTheme(pref: ThemePref, systemDark: boolean): 'light' | 'dark'`
  - `nextPref(p: ThemePref): ThemePref` (system → light → dark → system)
  - `readPref(stored: string | null): ThemePref` (anything else → `'system'`)
  - `themeScript: string`

- [ ] **Step 1: Write the failing tests**
  - `resolveTheme` covers all 6 combinations.
  - `nextPref` cycles in the order above.
  - `readPref(null)`, `readPref('')` and `readPref('blue')` return `'system'`.
  - **The script, run in a fake environment** (`node:vm` with a stub `localStorage`, `matchMedia` and `document.documentElement.classList`):
    - no stored value with system dark → `dark` class present
    - no stored value with system light → absent
    - stored `'light'` with system dark → absent
    - stored `'dark'` with system light → present
- [ ] **Step 2: Run `npm test`**

Expected: FAIL on the missing exports.
- [ ] **Step 3: Implement**
  - **Pure functions:** `readPref`, `resolveTheme` and `nextPref` in `theme.ts`.
  - **`themeScript`:** runs before paint. It applies the resolved class. When the preference is `system`, it adds a `matchMedia('(prefers-color-scheme: dark)')` change listener that re-applies the theme.
  - **`<html>`:** drops the hard-coded `dark` class and keeps `suppressHydrationWarning`.
  - **`viewport.themeColor`:**

```ts
[{ media: '(prefers-color-scheme: light)', color: '<light --background as hex>' }, { media: '(prefers-color-scheme: dark)', color: '<dark --background as hex>' }]
```

  Use hex because some browsers ignore oklch in the meta tag.
  - **`ThemeToggle`:**
    - It reads the preference from localStorage via `useSyncExternalStore`. The server snapshot is `'system'`, and the store is subscribed to a custom `bv-theme` event plus the `storage` event.
    - It shows a Monitor, Sun or Moon icon for the current preference.
    - Its `aria-label` is `Theme: System. Switch to Light`.
  - **Mobile Sheet:** a `role="radiogroup"` labelled "Theme" with three 48 px options, using `radioKeyIndex` from `src/lib/radio.ts` for the arrow keys.
- [ ] **Step 4: Run `npm test`, typecheck and lint**

Expected: all green.
- [ ] **Step 5: Browser check (playwright)**
  - With `emulateMedia({ colorScheme: 'dark' })` and empty storage, `<html>` has `dark`. With `'light'`, it doesn't.
  - Switching the emulated scheme while the page is open flips the theme.
  - Choosing Light, then reloading under a dark system, stays light.
  - No flash: a screenshot at `domcontentloaded` already has the right background.
- [ ] **Step 6: Ask the user, then commit:** `feat: theme follows the system by default, with light and dark overrides`

### Task 6: Installed-app icons (Android maskable, iOS)

**Files:**
- Create:
  - `scripts/icons.mjs`
  - `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/icons/icon-maskable-512.png`
  - `src/app/apple-icon.png` (180 × 180; Next adds the `<link rel="apple-touch-icon">`)
  - `scripts/icons.test.mjs`
- Modify:
  - `src/app/manifest.ts`
  - `package.json` (script `"icons": "node scripts/icons.mjs"`)

**Interfaces:**
- Consumes: the bolt paths and colours from `src/app/icon.svg` / `src/components/layout/logo.tsx` (copy the two path `d` strings and their fills).

- [ ] **Step 1: Write the failing test** `scripts/icons.test.mjs`
  - **Sizes:** for each file above, sharp metadata gives the stated size. `apple-icon.png` and `icon-maskable-512.png` have no transparent pixel (`stats().channels[3].min === 255`, or no alpha channel).
  - **Safe zone:** in `icon-maskable-512.png`, every pixel whose colour differs from the background lies inside the centred circle of radius 0.4 × 512.
  - **Manifest:** `manifest().icons` contains `{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }`, the 512 `any` entry, and `{ src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }`.
- [ ] **Step 2: Run `npm test`**

Expected: FAIL (files missing).
- [ ] **Step 3: Write `scripts/icons.mjs`.** It builds each icon as an SVG string and rasterises it with sharp. The background is the dark-theme `--ink` as hex.

| Icon | Background | Bolt size |
|---|---|---|
| any 192 / 512 | rounded square, `rx` = 22% | 64% of the side |
| maskable 512 | full square | 56% of the side (inside the 80% safe zone) |
| apple 180 | full square, opaque, no rounding | 70% of the side |

Run `npm run icons`.
- [ ] **Step 4: Update `manifest.ts`**
  - Icons as tested. Keep the SVG entry as `purpose: 'any'` after the PNGs.
  - `background_color` and `theme_color` take the dark `--background` hex.
- [ ] **Step 5: Run `npm test`**

Expected: PASS.

Then view the four PNGs, plus the maskable one under a circle mask, to check visually.
- [ ] **Step 6: Ask the user, then commit:** `feat: Android maskable and iOS home-screen icons`

### Task 7: Mobile side menu to mobile standards

**Files:**
- Modify:
  - `src/components/layout/header.tsx:69-96` (the `Sheet`)
  - `src/components/ui/sheet.tsx` (only if the content needs a `forceMount` / `asChild` hook for the drag)
- Create: `src/lib/menu-history.ts`, `src/lib/menu-history.test.ts`

**Interfaces:**
- Produces:
  - `shouldCloseOnDrag(offsetX: number, velocityX: number): boolean`: true when `offsetX > 80 || velocityX > 400`
  - `useBackToClose(open: boolean, close: () => void): void`

- [ ] **Step 1: Write the failing tests**
  - `shouldCloseOnDrag(81, 0)`, `(0, 401)` and `(10, 500)` → true.
  - `(80, 0)`, `(-200, -900)` and `(40, 100)` → false.
  - `menu-history.test.ts` drives the hook's pure core, `backToCloseCore(win, open, close)`, with a fake `history` and `addEventListener`:
    - Opening pushes one state `{ menu: true }`.
    - A `popstate` while open calls `close` once.
    - Closing by other means calls `history.back()` exactly once, which removes the pushed entry.
    - Re-opening does not stack a second entry.
- [ ] **Step 2: Run `npm test`**

Expected: FAIL (missing module).
- [ ] **Step 3: Implement and wire into the header Sheet**
  - **Back to close:** `useBackToClose(menuOpen, () => setMenuOpen(false))`.
  - **Swipe:** the panel is a framer `motion.div` with `drag="x"`, `dragConstraints={{ left: 0, right: 0 }}` and `dragElastic={{ left: 0, right: 0.6 }}`. `onDragEnd` closes the menu when `shouldCloseOnDrag(info.offset.x, info.velocity.x)` is true.
  - **Tap targets:** every link row and button is `min-h-12` (48 px).
  - **Kept from Radix:** overlay tap, Escape, scroll lock and focus return to the menu button. Do not override `onPointerDownOutside` / `onInteractOutside`.
- [ ] **Step 4: Run `npm test`, typecheck and lint**

Expected: all green.
- [ ] **Step 5: Browser check on touch input** (`isMobile: true, hasTouch: true`, 390 × 844), on `/` and `/faq`. After each close below, the menu is gone and the URL is unchanged:
  - Tap the backdrop at (50, 400) and at (50, 30) over the sticky header.
  - Swipe the panel right with `touchscreen` / pointer events, 120 px.
  - `page.goBack()` while open.
  - Press Escape.

  Also check that every menu row's `getBoundingClientRect().height` is ≥ 48, and that the page does not scroll while the menu is open.
- [ ] **Step 6: Ask the user, then commit:** `fix: mobile menu closes by backdrop tap, swipe and back; 48 px rows`

### Task 8: Verification script and final checks

**Files:**
- Modify: `scripts/verify-site.mjs`

- [ ] **Step 1: Replace the three.js and canvas checks** (lines 3–6 and 28–45) with:
  - no response body containing `WebGLRenderer` on `/` and `/ro` after a full scroll
  - `document.querySelectorAll('canvas').length === 0`
  - `#inside` height ≤ 2 × `innerHeight` at 390 px, with no sticky element inside it
  - server HTML of `/` contains "Catches the dirt", "Alkaline and Zinc" and "2,500"

  Keep the overflow and compare-table checks.

- [ ] **Step 2: Production build and run**

Run `npx next build --webpack`, `npx next start -p 3000`, then `node scripts/verify-site.mjs`.

Expected: exit 0, every check `ok`.

- [ ] **Step 3: Before/after Lighthouse on `/` (mobile)**

Run `npx lighthouse@12` with `CHROME_PATH` set to the cached Chromium.

Expected: a score not lower than the 48 recorded on 2026-12-10, with Total Blocking Time and JS transfer size reported. On this host, record the numbers rather than demand 90. Also expected: Accessibility 100, with the `color-contrast` audit passing on `/`, `/ro` and `/about`.

- [ ] **Step 4: Ask the user, then commit:** `test: verify script checks the no-3D Inside section and spec band`
