# Bharat Volt — Brand guidelines

Tokens live in `src/app/globals.css`. This file explains them.

## Who we are

An appliance showroom in Jhotwara, Jaipur. We help families choose a kitchen chimney or gas stove and fit it at home. The website exists to start a WhatsApp conversation.

- **Character:** local, dependable, hands-on
- **World:** the showroom counter and the technician's home visit: brushed steel, kitchen tile, afternoon light
- **Signature:** the WhatsApp message preview. It appears on the hero, the enquiry sheet and nowhere decorative

## Voice

- Plain words a shopkeeper would say across the counter. Say what the thing is and does: "90 cm hood for four-burner stoves", not "Ultra-wide masterpiece".
- No exclamation marks, no hype (premium, seamless, revolutionary), no unverifiable numbers.
- Headlines, labels and buttons have no trailing period. Sentence case everywhere.
- Claims only where true: same-day delivery and free fitting are Jaipur-only and must say so.

## Logo

Lockup: lightning mark, then **Bharat**Volt as one word ("Volt" in gold, Manrope 600), with "— ELECTRONICS —" centred underneath in small tracked capitals between two short rules.

The mark is a single bolt split into two gold facets, light on the left and deep on the right, like brushed metal catching light. It has no container on the site; the favicon (`src/app/icon.svg`) puts it on a near-black rounded square. No glow, outline or gradient beyond the two facets.

## Colour

Dark is the default theme; visitors can switch to light with the sun/moon button (saved in `localStorage` as `bv-theme`). Premium comes from warm near-black surfaces and one gold accent, not from effects.

| Role | Token | Dark (default) | Light |
|---|---|---|---|
| Page | `--background` | `#0c0c0e` | `#faf9f7` |
| Card | `--card` | `#141417` | `#ffffff` |
| Raised | `--secondary` | `#1d1d21` | `#f1efea` |
| Text primary | `--foreground` | `#f2f0ec` | `#16151a` |
| Text secondary | `--soft-foreground` | `#b6b2aa` | `#4b4841` |
| Text muted (meta) | `--muted-foreground` | `#8f8b83` | `#6b675f` |
| Accent / CTA | `--primary` | `#e2b04a` with dark text (10:1) | `#a16207` with white text (4.9:1) |
| Bolt facets | `--gold-light` / `--gold-deep` | `#f3cd78` / `#a87a22` | `#ca8a04` / `#78440a` |
| Dark band, footer | `--ink` | `#08080a` | `#16151a` |
| Hairline | `--border` | text at 8% | text at 9% |

Gold marks the main action (Enquire), the "Volt" in the logo and small signals only. No blue, no WhatsApp green outside WhatsApp itself.

## Type

- **Manrope** 400/500/600 for everything. Headlines 500 with slight negative tracking above 40px.
- **IBM Plex Mono** 400/500 for prices, specs, phone numbers and meta, with tabular figures.
- No uppercase tracked labels, no italics for emphasis, no weights above 600.

## Shape and depth

Radius: controls 8–10, cards 12–16, panels 20. Hairline borders instead of shadows; one soft neutral shadow for floating things (sheet, hero message card).

## Motion

One curve `cubic-bezier(0.22, 1, 0.36, 1)`. Hover 150ms colour change, press scale 0.98, sheet slide 400ms, one fade-and-rise per block on first view. Respect `prefers-reduced-motion`. No loops, bounces, parallax or hover lifts.

## Product imagery

Until real photos exist, products are drawn in SVG from their specs (width, glass front, burners, top). A real photo goes in `/public/products/` and is referenced from `image` in `src/content/products.ts`; it then replaces the drawing. Photos: product straight on, plain light-grey background, no text.
