# Bharat Volt

Website for Bharat Volt Electronics: RO water purifiers to buy, rent (₹399 or ₹499 a month) or have serviced, plus Aerixa kitchen appliances as an authorised dealer. Stores in Jaipur and Vasai-Virar; technicians in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar.

There is no database and no checkout. Content lives in typed files. Enquiries open WhatsApp with the message already typed, and a copy is emailed to the shop.

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, Radix primitives (shadcn/ui), framer-motion, zod, Resend. Hosted on Vercel.

## Run

```bash
npm install
npm run dev          # next dev --webpack, http://localhost:3000
npm test             # node:test: business rules, content, SEO markup, API routes
npm run typecheck
npm run lint
npm run indexnow     # after a deploy: tell Bing and Yandex every sitemap URL changed
```

On the owner's Windows machine Smart App Control blocks Turbopack's native binary, so dev and local builds use webpack: `npx next build --webpack`. Vercel builds normally.

## Environment

All variables are read and checked in [`src/config/env.ts`](src/config/env.ts). A bad value stops the build or request with the variable's name. Copy `.env.example` to `.env.local` for local work.

| Variable | Needed for | Without it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical links, sitemap, structured data | `https://bharatvolt.com` |
| `RESEND_API_KEY`, `ENQUIRY_EMAIL_TO` | Emailing enquiries and applications | WhatsApp still works; in production the API answers 502 |
| `EMAIL_FROM` | Sender of those emails | `Bharat Volt <enquiry@bharatvolt.com>` |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Search Console and Bing Webmaster ownership | No verification tag |
| `INDEXNOW_KEY` | `/indexnow-key.txt` and `npm run indexnow` | The key file answers 404 |

## Edit content

| What | File |
|---|---|
| Phone, WhatsApp, addresses, hours, cities covered, profile links | `src/config/site.ts` |
| Rental and service plans (the only fixed prices) | `src/content/plans.ts` |
| Products, specs, photos | `src/content/products.ts`, `src/content/stock.json` |
| Services, testimonials, FAQ, buying guides | `src/content/site-content.ts` |
| Colours and type | `src/app/globals.css`, explained in `docs/brand-guidelines.md` |
| Copy voice | `docs/brand-guidelines.md` (Voice) |

A new city in `site.coverage` gets its `/ro-on-rent/<city>` page, sitemap entry and structured data automatically.

## How the code is organised

See [`docs/architecture.md`](docs/architecture.md): the layers, what may import what, and how to add a form, a page or a plan.
