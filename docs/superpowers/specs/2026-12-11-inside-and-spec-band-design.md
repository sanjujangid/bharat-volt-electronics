# "Inside the purifier" and the spec band: redesign

Approved by the owner on 2026-12-11. Replaces the "Inside the purifier" part of
`2026-12-10-ro-launch-site-design.md` (approach B's lazy 3D section).

## Why

- **"Inside the purifier" feels stuck and boring.** It is pinned for 9 × 55svh (about 5 phone screens). The only change is one capsule lighting up and one line of text. Visitors think the page has frozen and cannot skip ahead. Stage names such as "UF" and "TDS adjuster" mean nothing to a household buyer. The 3D capsules do not look like a purifier or like water, and they cost three.js on a site that already misses its mobile performance target.
- **"What every model gives you" reads like a spreadsheet.** Six equal white boxes sit in one row. Numbers wrap ("12–15 / L"), and units are as big as numbers. Nothing leads.

Reference sites (Mi Redmi Note 17 Pro Max page and iQOO 15R, checked at 390 px on 2026-12-11):
- Neither has a long pinned section. Only the top bars are sticky.
- Chapters are short: headline, one or two lines, a visual, then 2–4 stat cards.
- Motion plays by itself (autoplay video, fade-in on arrival); the visitor never scrubs.
- Stats appear either as an accent icon, an accent number and a label in 2-column dark cards (Mi), or as one huge hero number followed by smaller pairs (iQOO).

## Goals

- **Inside the purifier answers what a buyer actually asks** ("what does it remove, is the water safe and tasty?") in about 1 to 1.5 phone screens, in normal scroll.
- **The spec band leads with one number.** No number or unit wraps at 360 px or wider.
- Motion uses framer-motion only, plays once by itself, and is off under reduced motion.

## Non-goals and anti-goals

- No sticky sub-nav (Mi-style); that is a separate piece of work.
- No scroll-jacking or pinned sections.
- No content hidden until JavaScript runs: server HTML must show every word and every final number.
- No new dependencies. No third colour: ink and copper only (light and dark themes).

## Approaches considered

1. **Short pinned section** (3 chapters × 60svh): still scroll-jacked, which is the core complaint. Rejected.
2. **Tap-to-explore cutaway diagram:** needs a purifier illustration we don't have, and hides content behind taps. Rejected.
3. **Three chapter cards with a self-playing water line, no 3D.** Chosen by the owner, together with removing the 3D scene and three.js.

## Design

### "9 stages, 3 jobs" (replaces InsidePurifier; same `id="inside"`, on `/` and `/ro`)

- **Header:** "Inside the purifier", lead "7 to 9 stages, depending on model. Here is what they do."
- **Three cards in stage order.** Each card has a big copper number (01 / 02 / 03), a title, one plain line saying what it removes or adds, and stage chips named exactly as in `STAGES`:
  1. **Catches the dirt.** Pre-filter, Sediment, Carbon. "Sand, rust, silt, chlorine and bad smell."
  2. **Makes it safe.** RO membrane, UV, UF. "Dissolved salts, heavy metals, bacteria and viruses."
  3. **Gives back taste.** TDS adjuster, Copper, Alkaline and Zinc. "The right minerals, a trace of copper and a softer taste."
- **Layout:** phones stack the cards; lg and up shows 3 columns.
- **Water line:** a copper SVG line joins the cards (vertical on phones, horizontal on desktop). Each card's segment draws with `pathLength` when the card comes into view (`whileInView`, once). The card's chips then appear one after another. Card text is never animated.
- **Reduced motion:** the line is fully drawn and the chips are shown, with no animation.
- **Removed:** the 3D scene, the SVG twin, the WebGL probe, `canUse3D`, `stageAt`, `src/lib/webgl.ts`, the three.js, @react-three/fiber and @types/three packages, and the dead `src/components/three/geometry.ts`.

### Spec band (replaces GlanceTiles on `/`)

- A full-width ink band. Text is light; accents use the copper tone that reads on ink.
- **Hero stat:** "7–9" (unit "stages", label "Purification stages") in very large type, on the left on desktop and on top on phones.
- **Five cards** in 2 columns on phones and 3 on desktop: 12–15 L/hr Purification rate; 2,500 ppm Max input TDS; 10–15 L Storage tank; 24–36 W Power use; 1 year Comprehensive warranty.
- **Card content:** a copper lucide icon, the number in large type, the unit smaller on the same line (never wraps), and the label in sentence case below.
- **Count-up:** numbers count up once when the band comes into view. Ranges count both ends, and separators stay ("2,500").
- **Count-up rules:**
  - Server HTML and no-JS show the final numbers.
  - If the band is already in view on load, there is no count-up.
  - With reduced motion, there is no count-up.
- **Footnote:** "Approximate figures; your technician sets the purifier to your water."

## Left to the builder

- Exact type sizes, card padding and icon choice per stat, within the two colours.
- Timing: total animation per card at most 1.2 s, count-up about 1 s.

---

## Addendum (2026-12-11): colour, theme, installed-app icons, mobile menu

The owner asked for these in the same piece of work.

### Colour: OKLCH tokens, WCAG-checked

- **OKLCH:** every colour token in `src/app/globals.css` (both themes), the brand doc and the product swatches is written as `oklch(L C H)` or `oklch(L C H / a)`. The look stays the same: each value is the OKLCH equivalent of today's hex, then nudged only where a contrast pair fails.
- **WCAG level (my call):** WCAG 2.2 **AA** across the site, with **AAA 7:1 for body text**, because it costs nothing here. Concretely:
  - **≥ 7:1:** foreground on background and on card
  - **≥ 4.5:1:** all other text tokens on the surfaces they sit on, the copper accent as text, button text on primary and primary-hover, copper-light on ink (spec band), and destructive on background
  - **≥ 3:1:** the focus ring and input borders against their background (1.4.11 non-text contrast). Today's input border fails at about 1.4:1, so it gets darker.
  - Large text (≥ 24 px, or ≥ 18.66 px bold) is held to AA 4.5:1 anyway, so one rule covers all text.
- **Enforcement:** a node:test reads the tokens from `globals.css`, converts OKLCH to sRGB, composites alpha over the surface, and checks every pair above in both themes. A wrong value cannot ship.

### Theme: light, dark, system (system is the default)

- **Preference:** `'light' | 'dark' | 'system'`, stored in localStorage under the existing key `bv-theme`. No stored value means `system`.
- **System:** follows `prefers-color-scheme` live, including changes while the page is open.
- **Before paint:** a script applies the theme before paint, so there is no flash. The server no longer hard-codes `class="dark"`.
- **Header:** one button cycles System → Light → Dark. Its icon shows the current choice (Monitor, Sun, Moon), and its label says the current choice and the next one.
- **Mobile menu:** a three-part "Theme" radiogroup.
- **Browser bar colour:** `themeColor` uses two media-query entries, light and dark, so the bar matches the page in each.

### Installed-app icons (Android and iOS)

- The site installs as a web app (PWA). Today the only icon is an SVG with transparent rounded corners. Android then draws it small on a white plate, and iOS shows a screenshot or a black box.
- **Android (maskable):** a 512 × 512 PNG, `purpose: "maskable"`. The background fills the square, and the bolt sits inside the central 80% safe zone so any mask shape (circle, squircle) keeps it whole.
- **Generic icons:** 192 and 512 PNGs with `purpose: "any"` for launchers that don't mask.
- **iOS:** `apple-icon.png`, 180 × 180. It is opaque and square with no rounded corners (iOS rounds them), and the bolt is about 70% of the width.
- **Manifest:** colours follow the default theme: `background_color` and `theme_color` take the dark ink. Installed apps can't follow system per launch, and dark matches the brand.
- **Generation:** icons are generated from the logo paths by a script (sharp), not drawn by hand, so they stay in sync.

### Mobile side menu: mobile-standard behaviour

- **What we know:** in Chromium mobile emulation, tapping outside the menu closes it. The owner sees it close only from the × button, so the real-device cause is still open, and these checks run on touch input.
- **Required behaviour:**
  - Tapping the dimmed backdrop closes the menu, including over the sticky header area.
  - Swiping the panel right closes it: a drag past 80 px, or a fast flick.
  - The Android back button and the browser back gesture close the menu instead of leaving the page.
  - Escape closes it.
  - The page behind does not scroll while the menu is open.
  - Focus is trapped inside and returns to the menu button.
  - Every menu row is at least 48 px tall (Android 48 dp; iOS 44 pt).
