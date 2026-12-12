# Pan-India content, Pricing page, colours and stock, and the water journey: design

**Status:** draft for the owner's approval, 2026-12-11, updated 2026-12-12 with the owner's answers.

**Follows:** `2026-12-11-inside-and-spec-band-design.md`, shipped in commit `0ac3401`. Everything in that design still holds unless this document says otherwise.

## Why

- **The site reads as a two-city shop.**
  - The problem: "Jaipur · Vasai-Virar" appears in the hero, in the site title and in Google's description.
  - The business:
    - It started in Jaipur.
    - Today it sells, fits and services RO purifiers and kitchen appliances, Aerixa included, in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar. Plan prices are the same in every one of these cities (owner, 2026-12-12).
    - It is expanding across India by taking on local technicians, service partners and freelancers.
  - The aim:
    - A visitor in Ahmedabad or Bengaluru should not leave thinking "not for me".
    - A technician in those cities should have a way to join.
- **Prices repeat, and some don't belong.** Home, `/ro` and `/services` show the same three plan cards in different orders, so the Aerixa plan appears on RO pages. There is no single place for prices.
- **Colours and stock are incomplete.**
  - Only some models have more than one colour photo.
  - Nothing tells a visitor when a colour or a product is out of stock.
- **"Inside the purifier" doesn't show the water changing.**
  - Today it is three job cards. They explain the stages but don't show what happens to the water.
  - The owner wants a journey: your water before, then the stages, then clean, tested water at the end.

## Goals

1. **Coverage:**
   - No page frames the business as limited to two cities.
   - Today's coverage is stated honestly where it helps.
   - Visitors in other cities get a clear next step: ask on WhatsApp.
2. **Joining:** technicians, service partners and freelancers can apply on a `/join` page.
3. **Prices:** `/pricing` holds every plan, and every other page shows only its own plans.
4. **Colours and stock:**
   - Every colour on the site is a version the maker actually sells. It shows a real photo of that version, or is listed as "Also in …" until one exists. No colour is made up.
   - One JSON file controls colours and stock.
   - The product page shows a large stock label for the chosen colour.
5. **Water journey:** "Inside the purifier" becomes one glass and five stops, ending in clean, tested water.

## Non-goals

- Selling or taking payment online.
- City landing pages such as "RO service in Ahmedabad". These come later, once a city has real coverage.
- A photo shoot. Photos come from the makers' public product pages and the supplier's posters (Part 3).
- AI image services.
- A login or admin screen for stock.

## Anti-goals (a failure even if it works)

- **No unbacked coverage claims.** The site must never claim a city where nobody can visit, for example "service anywhere in India", "pan-India network" or "technicians in 100 cities".
- **No unapproved promises on `/join`.** Pay, commission, training or response-time promises appear only if the owner gives them.
- **No altered products.** A photo is only cut out from its background, and claim badges such as "World's No.1" are painted over, as on today's photos. Nothing is recoloured or generated.
- **Stock labels in one place only.** A label never goes on the photo itself, and never on listing cards.
- **No scroll-jacking.** The glass changes once per stop and never follows scroll position or speed. The only scroll-linked motion is the small parallax drift (Part 4). It is decoration, it runs in CSS so the browser handles it off the main thread, and it is off with reduced motion. (The owner asked for parallax on desktop and phones, 2026-12-12.)

## Constraints

- **From the previous design:**
  - framer-motion for motion, and no new dependencies. sharp is already installed.
  - Server HTML carries every word and every final number.
  - Reduced motion means no animation.
  - Every colour token is OKLCH and passes the WCAG token test.
  - Files use CRLF line endings.
  - Ask the owner before any git command, read-only ones included. This applies to every helper or subagent too. Commits have no co-author line. Work happens on `develop`.
- **Honest claims.** The Consumer Protection Act 2019 and the CCPA's 2022 guidelines on misleading advertisements apply to every coverage, stock and photo claim.
- **Privacy:**
  - Today's policy says "We do not sell or share your details with anyone else". Once a partner or freelancer visits a customer, the customer's name, number and address go to that person, so the policy must say so.
  - `/join` collects applicants' details. The policy must cover the purpose, how long the details are kept and how to ask for deletion, as the DPDP Act 2023 requires.
- **Header widths.** These were measured on 2026-12-11.
  - A seventh top-bar link wraps "RO purifiers" at 1180 px and below.
  - At 1024 px the phone number wraps too.
  - The header already overflows by 29 px at 768 px.

## Approaches considered

### Part 1: location

- **(a)** Remove every city name. This loses local searches such as "RO service Jaipur" and hides the stores. Rejected.
- **(b) Chosen:** keep the city names, but move them out of the brand line and into a "Where we work" section, the footer and Contact.

### Part 2: where Pricing goes

- **(a)** A seventh top-bar link. It doesn't fit below 1180 px. Rejected.
- **(b) Chosen by the owner:**
  - Pricing replaces Guides in the top bar.
  - Guides moves to the footer and the ☰ menu.
  - The desktop nav starts at 1024 px.
- **(c)** Pricing in the footer only. Too hard to find. Rejected.

### Part 3: colour photos

- **(a) Chosen by the owner on 2026-12-12:** real photos only. They come from the makers' public product pages, the supplier's posters and clean listing photos, each checked against the maker's own pictures.
- **(b)** One recolour rule for every model. This was tested on 2026-12-11 on Atlas, against its real white photo, and rejected:
  - The result was blotchy.
  - It turned parts white that stay black on the real product: the control panel and the tap.
- **(c)** Recolour each model separately. Dropped on 2026-12-12, because the makers' pages showed two things:
  - Versions differ in more than body colour. MultiPro's white is a different design, and Brio's "silver" is its front panel.
  - No model is sold with a matte silver body.

  So a recoloured photo could show a unit that doesn't exist.
- **(d)** An AI image service. Rejected:
  - No tool or key is available here.
  - It would send the photos to a third party.
  - It may change product details.

### Part 4: the journey

- **(A) Chosen by the owner:** one glass, five stops.
- **(B)** Big photo chapters in the iQOO style. Our photos are 350–700 px wide and would blur at that size.
- **(C)** A before/after slider. It isn't a journey, and dragging it fights the page scroll on phones.

## Design

### 1. Pan-India content

**Coverage constant:** add `site.coverage = ['Jaipur', 'Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar']` and build every coverage sentence from it. Vasai-Virar is in the list because it is part of the Mumbai area the owner named, and the second store is there.

**Copy changes (exact text):**

| Where | Now | New |
|---|---|---|
| Home hero eyebrow (`src/app/page.tsx`) | Jaipur · Vasai-Virar · RO sale, rental and service | RO purifiers · Rental · Service at home |
| Default site title (`src/app/layout.tsx`) | Bharat Volt, Jaipur and Vasai-Virar: RO purifiers and service, Aerixa kitchen appliances | Bharat Volt: RO water purifiers to buy or rent, RO service, Aerixa kitchen appliances |
| Site description (`layout.tsx`) | …at Bharat Volt in Jaipur and Vasai-Virar. Ask the price on WhatsApp. | RO water purifiers to buy or rent from ₹500 a month, RO service plans for every brand, and Aerixa kitchen appliances, fitted and serviced at home. Ask the price on WhatsApp. |
| Manifest description | …fitted at home in Jaipur and Vasai-Virar | RO purifiers and service, and Aerixa kitchen appliances, fitted at home |
| `/ro` description | …RO service for every brand in Jaipur. | …RO service for every brand. |
| `/services` description | …at home in Jaipur. | …at home. |
| `/faq` description | …at Bharat Volt, Jaipur. | …at Bharat Volt. |
| `/testimonials` description | What customers in Jaipur say about… | What customers say about buying and fitting at Bharat Volt. |
| `/testimonials` lead | A few words from homes we have fitted in Jaipur | A few words from homes we have fitted |
| Home testimonials heading | From customers in Jaipur | From our customers |
| RO brand line (`products.ts` `brandMeta.RO`) | Sold, fitted, rented and serviced by Bharat Volt in Jaipur and Vasai-Virar. | Sold, fitted, rented and serviced by Bharat Volt. |
| Aerixa brand line (`products.ts` `brandMeta.Aerixa`) | Authorised Aerixa dealer in Jaipur. | Authorised Aerixa dealer. (Aerixa is sold and fitted in the Mumbai area too. The new line claims no territory either way; my call on the wording.) |
| FAQ "How do I buy a product?" answer | …or visit the showroom in Jhotwara. | …or visit our store in Jaipur or Vasai-Virar. |
| FAQ "Do you deliver and fit in Jaipur?" | (question and answer) | **Q:** Which cities do you cover? **A:** We sell, fit and service RO purifiers and kitchen appliances in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar, at the same plan prices in every city, and we are adding technicians in more cities. In another city, send us your city on WhatsApp and we tell you before you pay whether a technician can reach you. In Jaipur, orders confirmed before 4 pm are usually delivered the same day, and chimney fitting is free. |
| About page title | An appliance shop in Jaipur and Vasai-Virar | Started in Jaipur, growing across India |
| About page lead | Bharat Volt sells, fits and services RO purifiers for homes in Jaipur and Vasai-Virar… | Bharat Volt started as an appliance shop in Jhotwara, Jaipur. Today we sell, fit and service RO purifiers and kitchen appliances in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar, and we are building a team of technicians across India. We are also an authorised dealer for Aerixa kitchen appliances. |
| About description (metadata) | …in Jaipur and Vasai-Virar… | Bharat Volt sells, fits and services RO purifiers, started in Jaipur and now in the Mumbai area too, and is an authorised Aerixa dealer. GST and MSME (Udyam) registered. |
| Contact lead | Send an enquiry and we reply on WhatsApp, or visit us in Jhotwara, Jaipur or Vasai-Virar. | Send an enquiry and we reply on WhatsApp. We fit and service in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar; our stores are in Jhotwara, Jaipur and Vasai-Virar. |
| Enquiry form, area placeholder | Jhotwara, Jaipur | Area and city |
| `/services` lead | Our own technicians install what we sell, and service… | Our technicians install what we sell, and service… (the rest unchanged) |

**Deliberately unchanged:**
- the footer "Stores" column
- the Terms page (legal addresses)
- About's "A registered business" section
- the chimney note "Fitting is free inside Jaipur". The owner confirmed the same plan prices everywhere, not free fitting everywhere.
- the areas named on testimonials
- "The same shop that sold the product fits it…" (About), "fitted and serviced by the shop that sold them" (`/ro`) and "Fitted and serviced by us… One shop to call" (Home). Partners and freelancers who join visit as Bharat Volt technicians: Bharat Volt takes the booking and answers for the work, as the owner described (the person Bharat Volt has in that city makes the visit). These lines say who the customer deals with, so they stay true. Only "Our own technicians" changes, above. (My call.)

**"Where we work"** replaces "Visit the showroom" on Home. The `VisitCard`, with its map, stays on `/contact` only.

```
Started in Jaipur. Growing across India.
Our technicians fit and service purifiers and kitchen appliances in Jaipur,
Mumbai, Thane, Navi Mumbai and Vasai-Virar today, and we are adding technicians
in more cities.
[ Your city ____________ ] [Check on WhatsApp]
We tell you before you pay whether a technician can reach you.
Stores: Jhotwara, Jaipur · Vasai-Virar          (each links to Google Maps)
Technician or service partner in your city? Work with us →
```

**The city check:**
- It opens WhatsApp with the message `Hi Bharat Volt, do you fit and service RO purifiers in <city>?`. Nothing is sent to our server.
- The city is trimmed and limited to 60 characters.
- If the field is empty, the button asks for a city instead of opening WhatsApp.

**Guard test:** no page title or description contains "Jaipur and Vasai-Virar" or "Jaipur · Vasai-Virar".

### 1b. `/join`: "Work with Bharat Volt"

**Copy:**
- **Title:** Work with Bharat Volt
- **Lead:** We are growing across India and looking for RO and appliance technicians, service partners and freelancers in every city.
- **Who we are looking for:**
  - **RO technicians:** installation, service and filter changes.
  - **Appliance technicians:** chimneys, hobs, geysers and electrical fittings.
  - **Service partners:** a shop or team that can take visits in its own area.
  - **Freelancers:** paid by the visit, part-time.
- **How it works:**
  1. Send the form.
  2. We call you on WhatsApp to talk about your work and your area.
  3. We share the pay and terms. If it fits, you start taking visits near you.

**Form fields:**
- **Name** (required).
- **WhatsApp number** (required), with the same Indian mobile check as enquiries.
- **City** (required).
- **I am a** (required): RO technician, Appliance technician, Service partner or Freelancer.
- **Skills** (choose any): RO, Chimney, Hob, Geyser, Electrical, Cooler.
- **Years of experience:** Under 1, 1–3, 3–5 or 5+.
- **Message** (optional, up to 500 characters).
- A hidden honeypot field.

**Text around the form:**
- **Under the button:** "We use these details only to contact you about working with us." with a link to Privacy.
- **The button:** "Send on WhatsApp".
- **After sending:** "WhatsApp opened in a new tab with your application. Press send there and we will call you." with an "Open WhatsApp again" link, as on the enquiry form.

**Backend: `POST /api/join`**
- **Same protections as `/api/enquiry`:**
  - requests are capped at 4 KB
  - 5 requests per 10 minutes per IP
  - a filled honeypot gets a fake success
  - only the listed fields are accepted
  - every value is HTML-escaped in the email
- **Delivery, the same way as the enquiry form:**
  - "Send on WhatsApp" opens WhatsApp with the application filled in. That is the main path.
  - At the same moment the form posts to `/api/join` in the background (`keepalive`, errors ignored). The route emails it through the existing Resend setup with the subject "Partner application: <role>, <city>".
  - So no application is lost, even if email isn't set up in production. (My call: nothing in the repo shows whether Resend is configured on Vercel.)
- **Storage:** none anywhere else.

**Where it's linked:**
- the footer's Site column ("Work with us")
- the ☰ menu
- the "Where we work" section
- the sitemap

**Privacy page changes:**
- **Sharing with technicians.** Replace "We do not sell or share your details with anyone else" with: "We share your name, number and address only with the technician or service partner who visits you, and only for that visit. We do not sell your details or add you to marketing lists."
- **A new "Applications" section:**
  - what `/join` collects, and that it reaches us on WhatsApp and by email
  - that it is used only to contact the applicant about work
  - that it is kept for up to 12 months
  - that it is deleted on request on WhatsApp
- **Date:** update "Last updated".

### 2. Pricing

**`/pricing`:**
- **Title:** Pricing
- **Lead:** Our plans have fixed prices. Purifier prices change with stock and offers, so we send today's price on WhatsApp, the same day you ask.
- **Under the lead,** built from `site.coverage`: "The same plan prices in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar." The owner confirmed this on 2026-12-12.
- **Section "RO purifiers"** (`id="ro"`): the RO Rental Plan and RO Annual Service Plan cards.
- **Section "Aerixa kitchen appliances"** (`id="aerixa"`): the Aerixa Service Plan card.
- **A button row:** "Ask today's purifier price" (`EnquireButton`, product "RO purifier price").
- **"Questions about plans":** the existing FAQ entries "Why are purifier prices not shown?" and "How does the RO rental work?".
- **Metadata:**
  - title "Pricing: RO rental and service plans"
  - description "RO rental at ₹500 a month, RO annual service with parts at ₹3,000 a year, and the Aerixa service plan at ₹3,000 a year. Purifier prices on WhatsApp the same day you ask."

**`PlanCards`:** takes a required `slugs: Plan['slug'][]` and no longer shows all three by default.

**What each page shows:**

| Page | Shows |
|---|---|
| Home, "Rent it, or cover it for the year" | `ro-rental` and `ro-annual`, plus a link "All pricing →" to `/pricing` |
| `/ro`, `#plans` | `ro-rental` and `ro-annual` |
| RO product page, "Filter life and plans" | Text unchanged. The link becomes "See RO pricing" → `/pricing#ro` |
| Aerixa product page | A compact Aerixa Service Plan card (name, price, note, "Start this plan") under the note |
| `/services`, `#plans` | No cards. "Fixed-price plans for RO and Aerixa." and "See pricing" → `/pricing` |

**Navigation:**
- **Top bar:** `NAV` becomes Products, RO purifiers, Pricing, Services, About, Contact.
- **Guides:** leaves the top bar and appears in the footer's Site column and the ☰ menu.
- **Breakpoint:** the desktop nav shows from 1024 px (`lg`) instead of 768 px (`md`). Below that, every link is in ☰.
- **☰ menu order:** Home, Products, RO purifiers, Pricing, Services, About, Guides, Contact, Work with us.
- **Sitemap:** gets `/pricing` and `/join`.

**Acceptance:**
- At 1024, 1180 and 1280 px, no top-bar link or phone number wraps, and the header doesn't overflow.
- At 768 px the header doesn't overflow.

### 3. Colours and stock

**Data:** `src/content/stock.json`.
- It is read at build time, so an edit goes live after the push and the deploy, about 2 minutes on Vercel.
- It replaces the `colours` arrays in `src/content/products.ts`.

```json
{
  "ro": {
    "brio": [
      { "colour": "Black & Copper", "status": "in-stock", "photo": "real" },
      { "colour": "Black & Silver", "status": "in-stock", "photo": "real" },
      { "colour": "White & Copper", "status": "in-stock", "photo": "real" },
      { "colour": "White & Silver", "status": "in-stock", "photo": "real" }
    ],
    "aqua-veda": [
      { "colour": "Grey Black", "status": "in-stock", "photo": "real" },
      { "colour": "Black", "status": "in-stock", "photo": "none" },
      { "colour": "Sea Green", "status": "in-stock", "photo": "none" },
      { "colour": "Blue", "status": "in-stock", "photo": "none" }
    ]
  },
  "products": { "aerixa-kagu-chimney": "out-of-stock" }
}
```

**The fields:**
- **`status`:** `in-stock`, `out-of-stock` or `hidden`.
- **`photo`:** `real` or `none`.
- **Products not listed under `products`** are in stock.
- **Swatch colours** come from a fixed map in code: Black, White, Grey Black, Sea Green and Blue, plus Brio's four two-tone versions. A two-tone swatch is a circle split diagonally into the body colour and the front-panel colour (my call).
- **The image path is derived from the slug and colour:** `/products/ro/<slug>-<colour-in-kebab-case>.webp`, for example `brio-white-silver.webp`.

**Tests fail the build when:**
- a slug isn't a product
- a colour isn't in the swatch map
- a `real` colour has no image file
- a model has no visible colour with a photo

**Starting content.** Every colour starts `in-stock`; the owner changes it in `stock.json`.

| Model | Colours (photo) | Where a new photo comes from |
|---|---|---|
| Aqua Grand+ | Black (real, today's), White (real) | White: cut from the supplier's poster `assets/ro-posters/aqua-grand-plus-white.jpg`. The box overlapping its left edge is patched, as in the other cut-outs. If the cut fails review, White becomes `none`. |
| Aqua Veda | Grey Black (real: today's photo, which shows the Grey Black version); Black, Sea Green and Blue (`none`) | The maker's poster (Apple Water Purifier, made by Crystal Impex, Delhi) lists exactly these four. White isn't one of them, so it goes, and "Aqua" becomes "Sea Green" (my call). Full-size photos of the other three: the owner asks the supplier, and each turns `real` when it arrives. |
| Aquatica | Black, White (real, today's) | — |
| Ai-qua | Black (real, today's), White (real) | White: the clean photo on a Flipkart listing (`rukminim2.flixcart.com/image/800/1070/xif0q/water-purifier/q/a/m/ai-qua-organic-series-nile-original-imahggqzt4chuzxy.jpeg`). It matches the white unit on the Ai-qua box: black top and display, silver handle. RO Mega Mart's photos carry a watermark and aren't used. |
| MultiPro | Black, White (real, today's) | — |
| Brio | Black & Copper, Black & Silver, White & Copper, White & Silver (all real) | Nexus Series' product pages, SKUs BRIO0001–BRIO0004, on nexuswaterpurifier.com: `/wp-content/uploads/2023/05/BRIO-3-scaled.png`, `BRIO-2-scaled.png`, `BRIO-6-scaled.png` and `/wp-content/uploads/2024/12/BRIO-PRO-7.png`. All four replace today's Brio photo, so the set matches (my call). |
| Atlas | Black, White (real, today's) | — |

**How swatches behave:**
- Every visible colour with a photo gets a swatch, on lineup cards and on the product page.
- `none` colours are listed as "Also in …", as today.
- `hidden` colours appear nowhere.
- **Default colour on load:** the first `in-stock` colour with a photo. If there isn't one, the first visible colour with a photo.

**On the product page,** after a colour is picked, and on load for the default colour:

```
● ○ ○  White
┌───────────────────────────────────┐
│ White is out of stock right now   │   ← beside the swatches, not on the photo
└───────────────────────────────────┘
[Ask when White is back]                 ← replaces "Ask price on WhatsApp"
```

- **Out-of-stock colour:** a large label, "<Colour> is out of stock right now".
  - The main button becomes "Ask when <Colour> is back".
  - It sends the WhatsApp message "Hi Bharat Volt, please tell me when the <Model> (<Colour>) is back in stock."
- **Product-level `out-of-stock`** (any product, RO or Aerixa): "Out of stock right now" and "Ask when it's back".
- **Styling:**
  - Lineup and catalogue cards never show these labels.
  - Labels use existing tokens only, at a contrast of at least 4.5:1 in both themes.

**Making the photos:**
- **Tooling:** the existing `scripts/cutout.mjs` and `scripts/cutouts.json` (crop, shape, patch). No new tooling.
- **Sources:** each original goes in `assets/ro-posters/`, like today's posters. `assets/ro-posters/SOURCES.md` lists each file with its page URL and download date (my call, so the origin of every photo is on record).
- **Patches:** claim badges are painted over, for example Brio's "World's No.1 Copper RO", as on today's photos. Nothing else changes.
- **Acceptance:**
  - Each new cut-out has a transparent background, like today's.
  - Before release, the owner reviews a contact sheet of the new cut-outs next to the maker's originals.

**Product text that changes with the colours** (my call):
- **Ai-qua:** "The copper-finish handle and 100% ABS body…" becomes "The copper-finish handle on the black model and the 100% ABS body…". The feature "Copper-finish handle" becomes "Copper-finish handle (black)".
- **Brio:**
  - The tagline "A copper face on a black body" becomes "A copper or silver face, on a black or white body".
  - "wraps its control panel in a copper front" becomes "…in a copper or silver front".
  - The feature "Copper front panel" becomes "Copper or silver front panel".

### 4. Inside the purifier: one glass, five stops

This replaces the current three job cards. The section keeps `id="inside"` on `/` and `/ro`. The stop text is plain markup, so it is in the server HTML.

| # | Title | Line | Reading shown |
|---|---|---|---|
| 00 | Your tap water | Borewell, tanker or municipal: it can look clear and still carry dirt, dissolved salts, chlorine and germs. | TDS 900 ppm (example) |
| 01 | Catches the dirt | Sand, rust, silt, chlorine and bad smell. Chips: Pre-filter, Sediment, Carbon | TDS still 900 ppm: dirt is not TDS |
| 02 | Makes it safe | Dissolved salts, heavy metals, bacteria and viruses. Chips: RO membrane, UV, UF | TDS 40 ppm |
| 03 | Gives back taste | The right minerals, a trace of copper and a softer taste. Chips: TDS adjuster, Copper, Alkaline and Zinc | TDS 110 ppm |
| 04 | Clean, tested water | Your technician tests the water in front of you before leaving. | TDS 110 ppm, tested |

**Footnote:** "Example readings. Your water is different, and your technician tests yours."

**The glass** is an SVG, `aria-hidden`, with five states:

| Stop | The glass shows |
|---|---|
| 00 | Murky tint, with large and small particles |
| 01 | Clearer; large particles gone, faint dissolved dots remain |
| 02 | Clear, no dots |
| 03 | Clear, with a few teal mineral sparkles |
| 04 | Clear, with a check mark |

A TDS readout beside the glass shows each stop's reading and counts between values.

**Illustration colours:**
- Only the existing tokens.
- One exception: the murky water may use a low-opacity warm grey, `oklch(0.6 0.04 70 / 0.35)`, because dirty water can't be drawn in teal.

**Layout and motion:**
- **Desktop (1024 px and up):**
  - Two columns. The glass column is sticky, but only inside the section, and the stops scroll normally.
  - The stop crossing the middle of the screen becomes active, and the glass changes to that stop's state in about 0.6 s. It changes per stop; it doesn't follow scroll position.
  - The section is at most about 3 screens tall.
- **Phones:**
  - Nothing is sticky.
  - Each stop is a card with a small glass showing that stop's state. The glass plays its change once when the card comes into view.
  - The vertical water line from the current design joins the cards.
- **Parallax, on desktop and phones** (the owner asked for both, 2026-12-12):
  - It is a CSS scroll-driven animation (`animation-timeline: view()`), transform only, with no JavaScript. The browser runs it off the main thread, so scrolling stays smooth on cheap phones.
  - **Desktop:** the particles in the sticky glass drift slightly as the section scrolls.
  - **Phones:** as each card scrolls past, its small glass lifts by about 12 px and its particles drift inside it.
  - The rules sit inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Older browsers (before Chrome 115, Safari 26 and Firefox 159) and reduced motion show everything still.
  - This is the one scroll-linked effect the anti-goals allow.
- **Reduced motion:** no transitions. The desktop glass jumps between states, and phone glasses show their own state.
- **Without JavaScript:**
  - All text is visible.
  - The desktop glass shows stop 00.
  - Phone glasses show their own state.

**verify-site checks:**
- At 390 px, nothing inside `#inside` is sticky, and the section is at most 2.5 screens tall.
- The server HTML contains "Your tap water" and "Clean, tested water".
- With reduced motion emulated, `document.getAnimations()` has no running animation on any element inside `#inside`.

## Left to the builder

- **The glass:** its exact drawing, particle counts and the readout style, within the colours above.
- **Layout details:** spacing, type sizes and icons on `/join`, `/pricing` and "Where we work".
- **Form checks:** any validation of the city field and the join form beyond what is listed here.
- **Cut-out details:** crop boxes, masks and patch areas for the new photos, within the acceptance checks in Part 3.

## Settled with the owner

- **Aerixa in the Mumbai area:** sold and fitted there, so it is covered by `site.coverage` (2026-12-12).
- **Plan prices:** the same in every city we work in (2026-12-12).
- **Colours:** real photos only, and no Matte Silver (2026-12-12).
- **Pay and terms on `/join`:** shared on the call, as the page says. The owner left this as proposed.
- **Applications:** kept for up to 12 months. The owner left this as proposed.

## For the owner to do (not blocking)

- Ask the supplier (Apple Water Purifier / Crystal Impex) for full-size photos of Aqua Veda in Black, Sea Green and Blue.
- Check on Vercel that the Resend settings are set (`RESEND_API_KEY`, `ENQUIRY_EMAIL_TO`, `EMAIL_FROM`), so enquiry and `/join` emails arrive. WhatsApp works either way.
