# Structure Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganise the code into clear layers, remove dead and duplicate code, check environment settings in one place, and document it, with no visible change to the site.

**Architecture:** `domain/` holds business rules (pure, no React, no I/O), `server/` holds side effects (email, HTTP guards, the form route factory), `lib/` holds small generic helpers, `hooks/` holds shared client logic, and `components/` splits into `ui/` (primitives), `layout/`, `shared/` (reusable blocks) and `features/` (one folder per feature). `app/` only composes.

**Tech Stack:** Next.js 16 (webpack in dev), React 19, TypeScript, Tailwind 4, zod 4, node:test.

**Spec:** the approved proposal in the conversation of 2026-12-17 (structure tree, "what I'd skip" list). Decisions: keep `--copper*` token names (comment only); use `git mv`; no state library; inline execution; no commits (the owner commits).

## Global Constraints

- No visible change: same pages, copy, markup and styles. Screenshots before and after must match.
- Every step ends with `npx tsc --noEmit`, `npm run lint` and `npm test` passing.
- Files that node:test loads import each other with relative paths ending in `.ts`; React code uses `@/`.
- No new runtime dependencies. Remove `react-hook-form`, `@hookform/resolvers`, `@radix-ui/react-separator`, `@radix-ui/react-tabs`.
- Never `git commit`, `git push` or `git tag`.

## Review Focus

- An env var set to an invalid value (bad email, bad URL, short IndexNow key) fails loudly with the var's name, never its value.
- Behind Vercel the rate limit keys on the platform IP header, not on a spoofable client header.
- A form send whose email provider throws still answers 502, never 500 with a stack trace.
- A body over 4,000 bytes, bad JSON and a filled honeypot keep their current answers (413, 400, fake 200).
- After moves, `scripts/*.test.mjs` and `next.config.ts` imports still resolve.

---

### Task 1: Remove dead code

**Files:** delete `src/components/ui/{badge,card,dialog,form,input,separator,tabs}.tsx`, `src/lib/format.ts`; modify `package.json`.

- [ ] Delete the files with `git rm`; `npm uninstall react-hook-form @hookform/resolvers @radix-ui/react-separator @radix-ui/react-tabs`.
- [ ] Checks pass.

### Task 2: Checked environment settings

**Files:** create `src/config/env.ts`, `src/config/env.test.ts`; modify `src/config/site.ts`, `src/app/layout.tsx`, `src/lib/email.ts`, `src/app/indexnow-key.txt/route.ts`, `.env.example`.

**Interfaces — Produces:**
- `readPublicEnv(src?: Record<string, string | undefined>): { siteUrl: string }`: default `https://bharatvolt.com`, trailing slash dropped, throws `Invalid NEXT_PUBLIC_SITE_URL` when not an http(s) URL.
- `readServerEnv(src?): { resendApiKey?: string; enquiryEmailTo?: string; emailFrom: string; googleVerification?: string; bingVerification?: string; indexNowKey?: string; isProduction: boolean }`: blanks become undefined; `emailFrom` defaults to `Bharat Volt <enquiry@bharatvolt.com>`; throws `Invalid ENQUIRY_EMAIL_TO` / `Invalid INDEXNOW_KEY` (8–128 of `[A-Za-z0-9-]`); messages never contain the value.

- [ ] Tests: defaults when empty; trailing slash dropped; each invalid value throws with the var name and without the value; blank strings read as unset.
- [ ] Implement with zod; `site.url` reads `readPublicEnv().siteUrl`; every other `process.env` read in `src/` goes through `readServerEnv()`.
- [ ] `.env.example` lists all six variables with one-line comments.

### Task 3: Server layer and the form route factory

**Files:** `git mv` `src/lib/enquiry/rate-limit.ts` → `src/server/http/rate-limit.ts`, `src/lib/enquiry/body.ts(+test)` → `src/server/http/read-capped.ts(+test)`, `src/lib/email.ts(+test)` → `src/server/email.ts(+test)`; create `src/server/http/client-ip.ts(+test)`, `src/server/http/form-route.ts(+test)`; rewrite both `src/app/api/*/route.ts`.

**Interfaces — Produces:**
- `clientIp(headers: Headers): string`: order `x-vercel-forwarded-for`, `x-real-ip`, first `x-forwarded-for` entry, else `'unknown'`.
- `type ParseResult<T> = { ok: true; data: T } | { ok: false; spam?: boolean; errors?: Record<string, string> }` in `src/domain/parse-result.ts`.
- `createFormRoute<T>(o: { parse: (b: unknown) => ParseResult<T>; send: (d: T) => Promise<boolean>; tooMany: string; max?: number; windowMs?: number; maxBytes?: number }): (req: Request) => Promise<Response>`: defaults 5, 10 min, 4,000 bytes.

- [ ] Tests for `clientIp` (Vercel header wins over a forged `x-forwarded-for`) and `createFormRoute` with a fake `send`: 429 on the 6th call, 413, 400, 422 with errors, spam answers `{ ok: true }` without calling `send`, 200, `send` false → 502, `send` throws → 502.
- [ ] Each API route becomes `export const POST = createFormRoute({ parse, send, tooMany })`.

### Task 4: Domain layer

**Files:** `git mv` into `src/domain/`: `lib/{cities,coverage,registration,ro,stages,seo}.ts(+tests)`, `lib/enquiry/enquiry.ts(+test)` → `domain/enquiry.ts`, `lib/join/join.ts(+test)` → `domain/join.ts`; merge `lib/product-jsonld.ts(+test)` into `domain/seo.ts`; move `whatsappUrl` to `src/lib/whatsapp.ts` and `escapeHtml` to `src/lib/html.ts`; rename `lib/color.ts(+test)` → `lib/colour.ts`; `lib/menu-history.ts(+test)` → `src/hooks/use-back-to-close.ts(+test)`.

- [ ] Moves done; one script rewrites every import that pointed at an old path; `parseEnquiry`/`parseJoin` return `ParseResult<…>`.
- [ ] Checks pass, including `scripts/*.test.mjs`.

### Task 5: Shared form hook

**Files:** create `src/hooks/use-whatsapp-form.ts`, `src/hooks/first-error.test.ts`; move `Field` out of `enquiry.tsx` to `src/components/shared/form-field.tsx`; modify both forms.

**Interfaces — Produces:**
- `firstError<K extends string>(order: readonly K[], errors: Record<string, string>): K | undefined`.
- `useWhatsAppForm<F, D>(o: { initial: F; parse: (f: F) => ParseResult<D>; endpoint: string; message: (d: D) => string; order: readonly (keyof F & string)[] }): { fields: F; update: <K extends keyof F>(k: K, v: F[K]) => void; errors: Record<string, string>; sentUrl: string | null; doneRef: RefObject<HTMLDivElement | null>; submit: (e: FormEvent<HTMLFormElement>) => void }`: same steps as today (validate, focus first error, keepalive POST, open WhatsApp, focus the done panel); a failed POST logs `console.warn('[form] copy not sent')`.

- [ ] `firstError` test first; then the hook; both forms use it and keep their markup.

### Task 6: Components into ui / layout / shared / features

**Files:** `git mv` `components/section.tsx`, `registration-badges.tsx`, `motion/reveal.tsx` → `components/shared/`; split `components/blocks.tsx` into `shared/{visit-card,faq-list,testimonial-grid,cta-band}.tsx`; create `shared/json-ld.tsx` (`JsonLd({ data })`) and `shared/text-link.tsx` (`TextLink`, the underlined link class from pricing and city pages); `git mv` `components/{enquiry,join,home,inside,product,ro}` → `components/features/…`; `whatsapp/widget.tsx` → `features/enquiry/floating-enquire.tsx`.

- [ ] Moves, imports rewritten; all five JSON-LD script tags become `<JsonLd>`; comment next to `--copper` in `globals.css` saying it holds the teal brand accent.

### Task 7: Root error boundary

**Files:** create `src/app/global-error.tsx`.

- [ ] Client component with its own `<html lang="en-IN"><body>`, the same copy and recovery as `error.tsx` (try again, home link, WhatsApp).

### Task 8: Documentation and final checks

**Files:** rewrite `README.md`; create `docs/architecture.md`.

- [ ] README: what the site is (RO first, Aerixa second, five cities), commands, env table, where to edit content.
- [ ] architecture.md: layer rules (what may import what), how to add a form route, a city, a plan, a page; data flow of an enquiry.
- [ ] `npx next build --webpack` succeeds; before and after screenshots of home, /ro, /pricing, a product, a city page, /join match.
