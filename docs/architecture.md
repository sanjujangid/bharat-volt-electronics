# Architecture

A content site with two forms. No database, no accounts, no checkout. Every page is rendered on the server from typed content; the only runtime work is two POST endpoints that email a copy of a form.

## Layers

```
src/
  app/          Routes only: pages, metadata, sitemap, robots, API handlers. Composes the layers below.
  config/       site.ts: business facts (phone, stores, hours, cities). env.ts: every environment variable, checked.
  content/      Data: products, plans, FAQs, guides, stock. No logic beyond lookups.
  domain/       Business rules. Pure functions, no React, no I/O: form parsing, WhatsApp messages,
                RO lineup order, cities, coverage check, registration checksums, structured data (seo.ts).
  server/       Side effects that only run on the server: email (Resend), HTTP guards, the form route factory.
  lib/          Small generic helpers: cn, whatsappUrl, escapeHtml, theme script, colour maths, count-up.
  hooks/        Client logic shared by components: useWhatsAppForm, useBackToClose.
  components/
    ui/         Radix/shadcn primitives: button, sheet, accordion, label.
    layout/     Header, footer, logo, theme toggle.
    shared/     Blocks used on many pages: Section, PageHeader, FaqList, CtaBand, VisitCard, JsonLd, TextLink, Field, SentPanel, Reveal.
    features/   One folder per feature: enquiry, join, home, ro, product, inside.
```

### What may import what

| Layer | May import |
|---|---|
| `app` | everything below |
| `components` | `hooks`, `domain`, `content`, `config`, `lib`, and lower component folders (`features` → `shared` → `ui`) |
| `hooks` | `domain`, `config`, `lib` |
| `server` | `domain`, `config`, `lib` |
| `domain` | `content`, `config`, `lib` |
| `content` | `config` |
| `lib`, `config` | nothing in the project (`config/site.ts` reads `config/env.ts`) |

Never: `components` or `hooks` importing `server` (it would ship server code and secrets to the browser), or `domain` importing React.

One allowed exception: `shared/` blocks use `EnquireButton` from `features/enquiry`. The enquiry sheet is site-wide; its provider sits in the root layout.

Files that `node --test` loads import each other with relative paths ending in `.ts`; React code uses the `@/` alias.

## How an enquiry flows

1. `EnquireButton` (anywhere) opens the enquiry sheet through `EnquiryProvider` (root layout).
2. `EnquiryForm` keeps its fields in `useWhatsAppForm`. On submit the hook runs `parseEnquiry` (`domain/enquiry.ts`), the same parser the API uses.
3. Invalid: the first failed field gets focus and its error is announced. Valid: the hook posts a copy to `/api/enquiry` (keepalive, never blocks), opens WhatsApp with `buildWhatsAppMessage`, then shows the sent panel.
4. `/api/enquiry` is `createFormRoute` (`server/http/form-route.ts`): rate limit per IP (5 per 10 minutes, per server instance), 4 KB cap, JSON, parse, then `sendEnquiryEmail`. It answers 429, 413, 400, 422, 502 or 200. Spam gets a fake 200.

WhatsApp is the customer's channel; the email is the shop's copy. A failed email never blocks the customer.

## Errors

- Bad environment values throw at start-up with the variable's name, never its value (`config/env.ts`).
- API routes never answer 500: a throwing email provider is logged by error name and answered 502.
- `app/error.tsx` catches a failed page (retry, call, home); `app/global-error.tsx` catches a failed root layout with its own document.
- Logs carry no personal data: no names, phones or messages.

## Recipes

**A new form.** Add `parseX(input: unknown): ParseResult<X>` and `buildXMessage` in `domain/x.ts` with tests; add `sendXEmail` in `server/email.ts`; create `app/api/x/route.ts` as `export const POST = createFormRoute({ parse: parseX, send: sendXEmail, tooMany: '…' })`; build the form with `useWhatsAppForm`, `Field`, `inputClass` and `SentPanel`.

**A new city.** Add it to `site.coverage`. Its rental page, sitemap entry, pricing link and structured data follow. If it is served from a new store, extend `CityPage.store` in `domain/cities.ts`.

**A new plan or price.** Edit `content/plans.ts` and `plans.test.ts`. Cards, FAQs, structured data and city pages read from it. The share image `app/opengraph-image.jpg` shows "from ₹399": regenerate it if the lowest price changes.

**A new page.** Add `app/<path>/page.tsx` with `metadata` (title, description, `alternates.canonical`), add the path to `app/sitemap.ts`, and build it from `shared/` blocks.

## Tests

`npm test` runs node:test over `src/**/*.test.ts` and `scripts/**/*.test.mjs`. They cover the business rules, the content (including banned claims and copy), contrast of the colour tokens, structured data, env parsing and the API route factory. Components are checked by typecheck, lint and screenshots, not unit tests.
