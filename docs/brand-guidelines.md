# Bharat Volt — Brand guidelines

Tokens live in `src/app/globals.css`. This file explains them.

## Who we are

An appliance showroom in Jhotwara, Jaipur. RO sale and service is the main work: our own BharatVolt Aquaneer purifiers, and service for every RO brand. We are also an authorised Aerixa dealer for chimneys, hobs, induction, geysers and the air fryer. The website exists to start a WhatsApp conversation on +91 96494 55856 (calls and WhatsApp). No prices are published: price on enquiry.

- **Character:** local, dependable, hands-on
- **World:** the showroom counter and the technician's home visit: brushed steel, black glass, the copper of a lit burner
- **Signature:** the WhatsApp message preview. It appears on the hero, the enquiry sheet and nowhere decorative

## Voice

- Plain words a shopkeeper would say across the counter. Say what the thing is and does: "90 cm hood for four-burner stoves", not "Ultra-wide masterpiece".
- No exclamation marks, no hype (premium, seamless, revolutionary), no unverifiable numbers.
- Headlines, labels and buttons have no trailing period. Sentence case everywhere.
- Claims only where true: same-day delivery and free fitting are Jaipur-only and must say so.

## Logo

Lockup: spark-gap bolt, then **BHARATVOLT** in capitals (Manrope 600, tracking 0.14em, one colour: foreground, or white on dark), with **ELECTRONICS** left-aligned underneath at half the size, Manrope 500, tracking 0.5em, muted. No two-tone wordmark, no rules.

The mark is a bolt cut corner to corner by a hairline spark gap into two copper shards: copper-light above, copper-deep below. Paths live in `src/components/layout/logo.tsx` (`BOLT_UPPER`, `BOLT_LOWER`) and are reused by the favicon (`src/app/icon.svg`, on a near-black rounded square) and the RO fascia. No glow, outline or gradient. Minimum size: mark 16px, full lockup 120px wide. Clear space: the mark's height on every side.

## Colour

Dark is the default theme; visitors can switch to light with the sun/moon button (saved in `localStorage` as `bv-theme`). Graphite surfaces and one ember-copper accent, taken from the gas flame and copper ducting. The richness lives in the 3D product, not in the chrome.

| Role | Token | Dark (default) | Light |
|---|---|---|---|
| Page | `--background` | `#0b0b0d` | `#f6f6f5` |
| Card | `--card` | `#131315` | `#ffffff` |
| Raised | `--secondary` | `#1e1e21` | `#eeedeb` |
| Text primary | `--foreground` | `#f1efec` | `#141416` |
| Text secondary | `--soft-foreground` | `#b4b1ac` | `#45444a` |
| Text muted (meta) | `--muted-foreground` | `#8c8a86` | `#68676d` |
| Accent / CTA | `--primary` | `#e07a3f` with dark text (5.4:1) | `#b4501f` with white text (5.1:1) |
| Bolt facets | `--copper-light` / `--copper-deep` | `#f2a36f` / `#a8502a` | `#d9692f` / `#8a3a14` |
| Dark band, footer | `--ink` | `#08080a` | `#141416` |
| Hairline | `--border` | text at 8% | text at 9% |

Copper marks the main action (Enquire), the logo mark and small signals only. Inside the 3D models materials keep their real colour: brushed steel, black glass, brass burners, blue gas flame, and a copper rim light. No blue in the chrome, no WhatsApp green outside WhatsApp itself.

## Type

- **Manrope** 400/500/600 for everything. Headlines 500 with slight negative tracking above 40px.
- **IBM Plex Mono** 400/500 for prices, specs, phone numbers and meta, with tabular figures.
- No uppercase tracked labels, no italics for emphasis, no weights above 600.

## Shape and depth

Radius: controls 8–10, cards 12–16, panels 20. Hairline borders instead of shadows; one soft neutral shadow for floating things (sheet, hero message card).

Glass (`.glass`): frosted card at 62% of the card colour, 20px blur, hairline edge and a 1px top highlight. Used only for panels that sit over a 3D stage (tab bars, captions, the scroll showcase descriptions, the hero message card), so the blur has a model behind it to soften. Never on plain page sections.

## Motion

One curve `cubic-bezier(0.22, 1, 0.36, 1)`. Hover 150ms colour change, press scale 0.98, sheet slide 400ms, one fade-and-rise per block on first view. No bounces, parallax or hover lifts in the chrome.

The product is where motion lives:
- **Hero:** RO, Chimney and Hob tabs. The 3D model turns as the page scrolls and can be dragged. Switching examples settles the new model in with a short scale and quarter-turn.
- **Scroll showcase (home):** one sticky stage sweeps from left to right as you scroll, one product per screen, holding still while its description is readable on a glass panel on the other side. Scrolling up plays it in reverse. Below 1024px and with reduced motion the stage stays put and the panels crossfade.
- **Product page:** drag or arrow keys to turn; stoves have an Assembled / Parts view that lifts the pan supports, burners and top apart.
- Burner flames flicker slightly because they are lit. Nothing else loops.
- Cards and lists use photos (or the Aquaneer drawing). A page may hold several stages, but each stops rendering when it leaves the screen.
- With `prefers-reduced-motion`: no scroll turn, no sweep, no flicker, no entrance; drag still works. Without WebGL the product photo shows instead (the drawing for Aquaneer).

## Product imagery

Every product is modelled in 3D from its spec (`src/lib/model-spec.ts` → `src/components/three/models/`), shaped to match Aerixa's photos: matt black hoods with black glass, brass burners on toughened glass, white ABS geysers, the air fryer's copper ring. Materials are PBR under a three-softbox studio with ACES tone mapping; edges are always rounded (bevels ≥ 4 segments, round parts ≥ 48), never faceted or toy-like.

Aerixa photos (used with permission) live in `/public/products/<slug>.<ext>` and show on cards and in the product page Photo tab. Aerixa marks appear on Aerixa models only.

**BharatVolt RO machines** carry our own label: the spark-gap bolt and BHARATVOLT wordmark on a black glass fascia, the model name in tracked capitals underneath (AQUANEER, AQUANEER PRO, AQUANEER COPPER), a live readout and three status dots. Bodies: gloss white, graphite, or graphite with a copper band. The filter stages show through a smoked window. We also sell one partner RO, the **Aqua Royal Blue** cabinet (one model in white, black or blue cabinets, chosen with tabs on its 3D viewer). Its model keeps the brand's own look, a gloss cabinet under a clear cover with a blue wave graphic and a "Royal Blue" logo, and appears on /ro and in the catalog, not in the BharatVolt spotlight. No other RO brand names on the site; service copy says "any brand". RO cards show the live 3D model; the flat drawing is only the no-WebGL fallback.
