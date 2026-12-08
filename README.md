# Bharat Volt

Brand and enquiry website for Bharat Volt, Jhotwara, Jaipur. Next.js 16, Tailwind 4, shadcn/ui, framer-motion. No database: content lives in typed files and enquiries are emailed and opened on WhatsApp.

## Run

```bash
npm install
npm run dev        # next dev --webpack
npm test           # node:test, enquiry validation and rate limit
npm run typecheck
npm run lint
```

On this dev machine Smart App Control blocks the native SWC binary, so build locally with `npx next build --webpack`. Vercel builds normally.

## Edit content

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours | `src/config/site.ts` (TODO placeholders marked) |
| Products, prices, specs, photos | `src/content/products.ts` |
| Services, testimonials, FAQ, guides | `src/content/site-content.ts` |
| Brand colours and type | `src/app/globals.css`, explained in `docs/brand-guidelines.md` |

## Enquiries

The form validates on the client, posts to `/api/enquiry` (validated again, honeypot, 5 per 10 minutes per IP per instance) and opens WhatsApp with the prefilled message. The API emails the lead through Resend. Set `RESEND_API_KEY`, `ENQUIRY_EMAIL_TO` and `EMAIL_FROM` (see `.env.example`) in Vercel.
