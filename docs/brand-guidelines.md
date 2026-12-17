# Bharat Volt — Brand guidelines

Tokens live in `src/app/globals.css`. This file explains them.

## Who we are

An appliance shop that started in Jhotwara, Jaipur, with a second store in Vasai-Virar. RO is the main work: seven RO purifiers from other makers that we choose, sell, rent, fit and service, and service for any RO brand. We are also an authorised Aerixa dealer for chimneys, hobs, induction, geysers and the air fryer. The website exists to start a WhatsApp conversation on +91 96494 55856 (calls and WhatsApp). Product prices are on enquiry; only the service plans show prices (RO rental ₹499 a month with a ₹1,999 refundable deposit, RO annual plan ₹2,999, Aerixa service plan ₹2,999).

- **Character:** local, dependable, hands-on
- **World:** the showroom counter and the technician's home visit: brushed steel, black glass, the copper of a lit burner
- **Signature:** the WhatsApp message preview in the enquiry sheet, and nowhere decorative

## Voice

- Plain words a shopkeeper would say across the counter. Say what the thing is and does: "90 cm hood for four-burner stoves", not "Ultra-wide masterpiece".
- No exclamation marks, no hype (premium, seamless, revolutionary), no unverifiable numbers.
- Headlines, labels and buttons have no trailing period. Sentence case everywhere.
- A question keeps its question mark ("Question not here?"). A one-sentence lead under a heading has no period; two or more sentences end with one.
- Product taglines say what the thing is or does, from its specs ("Forged brass burners on 8 mm toughened glass"), even where the maker's own tagline is hype.
- Claims only where true: same-day delivery and free fitting are Jaipur-only and must say so.

## Logo

Lockup: spark-gap bolt, then **BHARATVOLT** in capitals (Manrope 600, tracking 0.14em, one colour: foreground, or white on dark), with **ELECTRONICS** left-aligned underneath at half the size, Manrope 500, tracking 0.5em, muted. No two-tone wordmark, no rules.

The mark is a bolt cut corner to corner by a hairline spark gap into two teal shards: light teal (`--copper-light`) above, deep teal (`--copper-deep`) below. Paths live in `src/components/layout/logo.tsx` (`BOLT_UPPER`, `BOLT_LOWER`) and are reused by the favicon (`src/app/icon.svg`, on an ink rounded square), the installed-app icons (`npm run icons`) and the RO fascia. No glow, outline or gradient. Minimum size: mark 16px, full lockup 120px wide. Clear space: the mark's height on every side.

## Colour

The theme follows the visitor's system (light or dark) by default; the header button cycles System → Light → Dark and saves the choice in `localStorage` as `bv-theme`. Blue-slate neutrals and one calm teal accent: the colour of clean water, between trust (blue) and health (green), and easy on the eyes. Every value is OKLCH; `src/lib/color.test.ts` fails the build if a pair below drops under WCAG 2.2 AA (body text AAA 7:1). Token names `--copper*` are historical and hold the teal accent.

| Role | Token | Dark | Light |
|---|---|---|---|
| Page | `--background` | `oklch(0.17 0.018 225)` | `oklch(0.975 0.004 225)` |
| Card | `--card` | `oklch(0.205 0.018 225)` | `oklch(1 0 0)` |
| Raised | `--secondary` | `oklch(0.25 0.018 225)` | `oklch(0.955 0.008 225)` |
| Text primary | `--foreground` | `oklch(0.95 0.008 225)` (≥ 7:1) | `oklch(0.22 0.02 225)` (≥ 7:1) |
| Text secondary | `--soft-foreground` | `oklch(0.8 0.01 225)` | `oklch(0.38 0.02 225)` |
| Text muted (meta) | `--muted-foreground` | `oklch(0.68 0.015 225)` | `oklch(0.5 0.02 225)` |
| Accent / CTA | `--primary` | `oklch(0.76 0.11 200)` with dark text (9:1) | `oklch(0.5 0.1 200)` with white text (5.6:1) |
| Accent as text | `--copper` | `oklch(0.76 0.11 200)` | `oklch(0.48 0.1 200)` |
| Bolt facets | `--copper-light` / `--copper-deep` | `oklch(0.84 0.09 200)` / `oklch(0.55 0.1 200)` | `oklch(0.8 0.1 200)` / `oklch(0.4 0.09 200)` |
| Dark band, footer | `--ink` | `oklch(0.13 0.018 225)` | `oklch(0.23 0.035 225)` |
| Input border | `--input` | text at 40% (≥ 3:1) | text at 50% (≥ 3:1) |
| Hairline | `--border` | text at 9% | text at 10% |

Teal marks the main action (Enquire), the logo mark and small signals only. Product photos keep their real colours. No WhatsApp green outside WhatsApp itself. Dark surfaces are blue-slate, never pure black.

## Type

- **Manrope** 400/500/600 for everything. Headlines 500 with slight negative tracking above 40px.
- **IBM Plex Mono** 400/500 for prices, specs, phone numbers and meta, with tabular figures.
- No uppercase tracked labels, no italics for emphasis, no weights above 600.

## Shape and depth

Radius: controls 8–10, cards 12–16, panels 20. Hairline borders instead of shadows; one soft neutral shadow for floating things (sheet, floating Enquire button).

Buttons: the home hero uses pills. The main action is a solid teal pill; the second action is a glass pill (`.glass-pill`: 45% of the card colour, 16px blur, hairline edge, 1px top highlight). On phones the floating Enquire button is a teal glass pill clear of the home indicator. Everywhere else buttons keep the 10px control radius.

Glass (`.glass`, `.glass-pill`) goes only where something sits behind it to blur, such as a soft light or a photo. Never on plain page sections.

## Motion

One curve `cubic-bezier(0.22, 1, 0.36, 1)`. Hover 150ms colour change, press scale 0.98, sheet slide 400ms, one fade-and-rise per block the first time it scrolls into view. Content is visible before JavaScript loads; only blocks still below the screen are hidden to play in. No bounces, hover lifts or looping motion in the chrome.

Where motion explains something:
- **Home hero:** three RO purifiers. Tap a back one, or swipe on a touch screen, and it slides to the front in 0.3s while the old front steps back and dims. Back purifiers are buttons for keyboard users.
- **Colour swatches:** the photo crossfades to the chosen colour.
- **Inside the purifier:** five stops of the water's journey with one glass that clears as it goes, and a TDS reading that counts down. A small scroll parallax on the glass.
- **Spec band:** the figures count up once when the band scrolls into view.
- With `prefers-reduced-motion`: no slides, counts, parallax or entrances; everything shows in its final state.

## Product imagery

Photos only, no 3D. RO purifiers are cut out of the makers' posters (`npm run cutouts`) and live in `/public/products/ro/<model>-<colour>.webp`. `src/content/stock.json` sets each model's colours and stock; a colour marked as photographed without its photo fails the build. Only photographed colours get a swatch; the rest are listed as text.

Aerixa photos (used with permission) live in `/public/products/<slug>.<ext>` and keep their white background. Aerixa marks appear on Aerixa products only.

RO models keep their makers' names and series. No other RO brand names on the site, no "World's No.1" claims from the posters, and no other dealer's name. Service copy says "any brand".
