# Pan-India content, Pricing page, colours and stock, water journey: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:**
- Stop framing Bharat Volt as a two-city shop, and give technicians a way to join.
- Put every plan price on one `/pricing` page.
- Drive RO colours and stock from one JSON file, with real maker photos.
- Turn "Inside the purifier" into one glass and five stops.

**Architecture:**
- Every rule lives in a pure module that `node --test` loads directly:
  - coverage: `listJoin` and `coverageList` in `src/config/site.ts`, and `cityCheckMessage` in `src/lib/coverage.ts`
  - joining: `parseJoin`, `buildJoinMessage` and `joinSubject` in `src/lib/join/join.ts`
  - prices and menus: `pickPlans` in `plans.ts`, `faqsByQuestion` in `site-content.ts`, and `NAV`, `MENU` and `SITE_LINKS` in `nav.ts`
  - stock:
    - `src/content/stock.json`, parsed and resolved by `src/content/stock.ts`
    - `stockNotice` and `defaultColourIndex` in `src/lib/ro.ts`
  - journey: `JOURNEY` and `GLASS_STATES` in `src/lib/stages.ts`, and `countBetween` in `src/lib/count.ts`
- `stock.ts` validates `stock.json` as it loads.
  - A bad edit fails `next build`, so Vercel keeps the last good deploy.
  - The check that every `real` photo file exists runs in `npm test`.
- Components only render. `scripts/verify-site.mjs` checks browser behaviour against a running server: header widths, the sticky glass, reduced motion and WhatsApp popups.

**Tech Stack:**
- Next.js 16.5.1 (`--webpack`), React 19, Tailwind 4
- framer-motion 12.43, zod 4, Resend
- node:test with type stripping (Node 26)
- sharp, and playwright-core with the cached Chromium 1255

**Spec:**
- `docs/superpowers/specs/2026-12-11-pan-india-pricing-colours-journey-design.md`, approved 2026-12-12, commit `fb09fab`.
- "Spec §N table" means that table's exact text. This plan does not repeat the copy.

## Global Constraints

- **Git:**
  - Ask the owner before every git command, read-only ones included.
  - Also ask before running any helper that calls git: `sdd-workspace`, `task-start`, `task-done`, `review-package`.
  - Every subagent prompt says "run no git commands, not even read-only ones".
  - Commits carry no Co-Authored-By line or any other Claude credit.
  - Work on `develop`.
  - Never commit `next-env.d.ts`.
  - `src/config/site.ts` already holds an uncommitted owner change (`branch.line1`). Ask before Task 1's commit whether it goes in.
- **Dependencies:** none new.
  - framer-motion handles JS motion.
  - sharp and playwright-core are already installed.
- **Server HTML carries every word and every final number.** No text is at `opacity: 0` in server markup.
- **Reduced motion means no animation,** JS or CSS.
- **Colours:**
  - Every colour token is `oklch(...)` and passes `src/lib/color.test.ts`.
  - The only new token is `--water-murky: oklch(0.6 0.04 70 / 0.35)`.
  - The swatch values in `stock.ts` are OKLCH too.
- **Honest claims.** These follow the Consumer Protection Act 2019 and the CCPA's 2022 guidelines.
  - Never write "service anywhere in India", "pan-India network" or "technicians in 100 cities".
  - No promise on `/join` about pay, commission, training or response time.
  - Photos are only cut out, with claim badges painted over. They are never recoloured or generated.
  - Stock labels appear only on the product page, beside the swatches. Never on a photo, and never on a listing card.
- **No scroll-jacking.**
  - The glass changes once per stop.
  - The only scroll-linked motion is the CSS parallax in Task 11.
- **The owner's legal (person) name never appears** on the site, in the data or in `SOURCES.md`.
- **Copy:**
  - Use the spec's exact strings.
  - Leave the spec's "Deliberately unchanged" list as it is: the footer Stores column, Terms, About's "A registered business", the chimney note "Fitting is free inside Jaipur", the testimonial areas and the "same shop" lines.
- **Imports in tested modules:**
  - `node --test` cannot resolve `@/`.
  - A module that a test loads imports local modules at runtime by relative path, with the `.ts` extension (`allowImportingTsExtensions` is on).
  - `@/` stays fine for type-only imports and in components.
  - Import JSON as `import raw from './stock.json' with { type: 'json' }`. Node requires the attribute; Next's SWC keeps it for webpack (`keepImportAttributes`).
- **Line endings:**
  - Keep each file's endings. Most of `src` is CRLF; `scripts/cutouts.json` is LF.
  - Write new files with CRLF.
- **Commands:**
  - Tests: `npm test`. One file: `node --test <file>`.
  - Typecheck: `npm run typecheck`.
  - Lint: `node node_modules/eslint/bin/eslint.js src`.
  - Dev server: `node node_modules/next/dist/bin/next dev --webpack --port 3000`. Smart App Control blocks Turbopack.
  - Build: `npx next build --webpack`. Stop the dev server first; both write `.next`.
  - Production server: `npx next start -p 3100`.
  - Browser checks: `node scripts/verify-site.mjs <base url> [screenshot dir]`.
- **Next.js:**
  - Follow the patterns already in the repo; they build on 16.5.1.
  - Read `node_modules/next/dist/docs/` before using any Next API the repo doesn't use yet.

## Review Focus

1. **The owner's typos in `stock.json`.** Examples: "white", "Out of stock", a slug that isn't a product, a colour listed twice.
   - Expected: the build fails with a message naming the file, the slug and the bad value, and the live site stays on the last good deploy.
   - Pinned by Task 7's tests "a typo fails with the place and the value" and "stray slugs are caught".
2. **Every colour of a model out of stock, or all of them hidden.**
   - Expected: the page still opens on a real photo, with the label already showing.
   - If every colour is hidden, the build fails instead of showing an empty frame.
   - Pinned by Task 7's "default photo…" and "a model needs at least one visible colour with a photo", and by Task 8's "default colour…" and "server and client agree on the default colour".
3. **A long or emoji city in the city check.** Examples: "Pune 🙏", 80 characters, only spaces.
   - Expected: WhatsApp opens with a readable city capped at 60 characters, or the field asks for a city.
   - A split emoji must never throw a `URIError`.
   - Pinned by Task 4.
4. **Bots and junk on `/api/join`.** Examples: unknown or repeated skills, seven skills, a made-up role, a body over 4 KB, non-JSON, rapid repeats.
   - Expected: a 4xx response and no email.
   - A filled honeypot gets a fake success.
   - Pinned by Task 2's tests and route checks.
5. **The header at widths between the measured ones,** such as 1100 and 1279 px (iPad landscape).
   - Expected: no link or phone number wraps, and nothing overflows.
   - Pinned by Task 6, which checks 1100 and 1279 px as well as the spec's widths.

## Parts

| Part | Tasks | Notes |
|---|---|---|
| Pan-India content and joining | 1–4 | |
| Pricing and navigation | 5–6 | The menu links to `/join` from Part 1. |
| Colours and stock | 7–9 | |
| The water journey | 10–11 | |
| Release check | 12 | |

Each part can ship after its last task. Pushing is the owner's call.

---

### Task 1: Coverage line and pan-India copy

**Files:**
- Modify: `src/config/site.ts`. Create: `src/config/site.test.ts`.
- Modify: `src/content/site-content.ts:27-43`. Create: `src/content/site-content.test.ts`.
- Modify: `src/content/products.ts:41-47`, `src/content/products.test.ts` and `src/content/copy.test.ts`.
- Modify, copy only:
  - `src/app/layout.tsx:17,21`
  - `src/app/manifest.ts:7`
  - `src/app/page.tsx:31,132`
  - `src/app/ro/page.tsx:15`
  - `src/app/services/page.tsx:11,25`
  - `src/app/faq/page.tsx:8`
  - `src/app/testimonials/page.tsx:7,13`
  - `src/app/about/page.tsx:9,22-23`
  - `src/app/contact/page.tsx:14`
  - `src/components/enquiry/enquiry.tsx:129`
- Modify: `scripts/verify-site.mjs`.

**Interfaces:**
- Produces:
  - `site.coverage`: `['Jaipur', 'Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar']`, inside the `as const` object
  - `listJoin(items: readonly string[]): string`
  - `coverageList: string`, equal to `'Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar'`

- [ ] **Step 1: Write the failing tests**

`src/config/site.test.ts`:

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { coverageList, listJoin, site } from './site.ts'

test('coverage is the five places we fit and service today', () => {
  assert.deepEqual([...site.coverage], ['Jaipur', 'Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar'])
  assert.equal(coverageList, 'Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar')
})

test('listJoin uses commas and a final "and"', () => {
  assert.equal(listJoin([]), '')
  assert.equal(listJoin(['Jaipur']), 'Jaipur')
  assert.equal(listJoin(['Jaipur', 'Mumbai']), 'Jaipur and Mumbai')
})
```

`src/content/site-content.test.ts`:

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { faqs } from './site-content.ts'

test("the cities answer states today's coverage and the next step", () => {
  assert.equal(faqs.find(f => f.q === 'Which cities do you cover?')?.a,
    'We sell, fit and service RO purifiers and kitchen appliances in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar, at the same plan prices in every city, and we are adding technicians in more cities. In another city, send us your city on WhatsApp and we tell you before you pay whether a technician can reach you. In Jaipur, orders confirmed before 4 pm are usually delivered the same day, and chimney fitting is free.')
  assert.ok(!faqs.some(f => f.q === 'Do you deliver and fit in Jaipur?'))
})

test('the buy answer points to both stores', () => {
  assert.match(faqs.find(f => f.q === 'How do I buy a product?')!.a, /or visit our store in Jaipur or Vasai-Virar\./)
})
```

`src/content/products.test.ts` (add):

```ts
test('brand lines claim no territory', () => {
  assert.deepEqual(brandMeta, { Aerixa: 'Authorised Aerixa dealer.', RO: 'Sold, fitted, rented and serviced by Bharat Volt.' })
})
```

`src/content/copy.test.ts` (add):

```ts
const TWO_CITY = ['Jaipur and Vasai-Virar', 'Jaipur · Vasai-Virar']
/** a title=, title:, description: or default: followed by its quoted string, across line breaks */
const META = /\b(title|description|default)\s*[:=]\s*\{?\s*(['"`])([\s\S]*?)\2/g

test('no title or description frames the business as two cities', () => {
  for (const [file, text] of sources()) for (const m of text.matchAll(META)) {
    for (const b of TWO_CITY) assert.ok(!m[3].includes(b), `${b} in ${file}: ${m[3]}`)
  }
})

test('no coverage claim the business cannot back', () => {
  for (const [file, text] of sources()) for (const r of [/anywhere in india/i, /pan-india/i, /all over india/i]) {
    assert.ok(!r.test(text), `${r} in ${file}`)
  }
})

/** Text the spec §1 table replaces */
const RETIRED = ['Our own technicians', 'From customers in Jaipur', 'homes we have fitted in Jaipur', 'every brand in Jaipur', 'at home in Jaipur', 'at Bharat Volt, Jaipur', 'customers in Jaipur say', 'for homes in Jaipur and Vasai-Virar', 'or visit us in Jhotwara', 'placeholder="Jhotwara, Jaipur"', 'Jaipur · Vasai-Virar · RO sale']

test('copy retired by the pan-India change is gone', () => {
  for (const [file, text] of sources()) for (const r of RETIRED) assert.ok(!text.includes(r), `${r} in ${file}`)
})
```

`scripts/verify-site.mjs`: add these checks before the browser launches. They need only `fetch`.
- Read `/sitemap.xml` and take every `<loc>`. Swap its origin for `base` and fetch the page.
- Check that neither its `<title>` nor its `<meta name="description">` contains "Jaipur and Vasai-Virar" or "Jaipur · Vasai-Virar".
- Check the `description` in `/manifest.webmanifest` the same way.

- [ ] **Step 2: Run the tests and watch them fail**

Run: `node --test src/config/site.test.ts src/content/site-content.test.ts src/content/products.test.ts src/content/copy.test.ts`

Expected: FAIL, on:
- the missing `coverageList` and `listJoin`
- the FAQ
- `brandMeta`
- the three copy guards

None of the failures should come from a typo.

Then start the dev server and run `node scripts/verify-site.mjs http://localhost:3000`.

Expected: the meta checks FAIL on `/`, `/about`, every RO product page (they carry the RO brand line) and the manifest.

- [ ] **Step 3: Implement**
  - **`site.ts`:**
    - add `coverage` to `site`
    - `listJoin` gives "a, b and c"; one item stands alone; an empty list gives `''`
    - `export const coverageList = listJoin(site.coverage)`
  - **`site-content.ts`:**
    - Import `{ coverageList } from '../config/site.ts'`.
    - Change the FAQ rows as in the spec §1 table.
    - The cities question takes the place of "Do you deliver and fit in Jaipur?". Its answer interpolates `coverageList`.
  - **`products.ts`:** `brandMeta` as in the table.
  - **Every other row of the spec §1 table,** in the files listed above. The About lead and the Contact lead interpolate `coverageList`, imported from `@/config/site`.
  - **Ruling R1** (plan's call): in the RO category summary, "fitted, rented and serviced by our own team" becomes "…by our team". The reason is the same one that makes the spec change "Our own technicians".
  - **Ruling R2** (plan's call): About keeps its "Visit us" `VisitCard`. The spec's "stays on `/contact` only" was written about Home.

- [ ] **Step 4: Run everything and watch it pass**

Run: `npm test`, then `npm run typecheck`, then `node scripts/verify-site.mjs http://localhost:3000`.

Expected:
- All green.
- `site-content.ts` is the first app module with a runtime `.ts`-extension import. The dev server compiles every page with it.

- [ ] **Step 5: Ask the owner, then commit:** `feat: coverage line and pan-India copy`

### Task 2: `POST /api/join`

**Files:**
- Create: `src/lib/join/join.ts` and `src/lib/join/join.test.ts`.
- Modify: `src/lib/email.ts`.
- Create: `src/app/api/join/route.ts`.

**Interfaces:**
- Consumes:
  - From `src/lib/enquiry/enquiry.ts`: `normalizePhone(input: string): string | null`, imported as `'../enquiry/enquiry.ts'`.
  - Also from `enquiry.ts`: `escapeHtml`, used in `email.ts`.
  - `createRateLimiter`, from `src/lib/enquiry/rate-limit.ts`.
- Produces (`join.ts`):
  - `ROLES = ['RO technician', 'Appliance technician', 'Service partner', 'Freelancer'] as const`
  - `SKILLS = ['RO', 'Chimney', 'Hob', 'Geyser', 'Electrical', 'Cooler'] as const`
  - `EXPERIENCE = ['Under 1', '1–3', '3–5', '5+'] as const`. These are en dashes.
  - `type Application = { name: string; phone: string; city: string; role: (typeof ROLES)[number]; skills: (typeof SKILLS)[number][]; experience?: (typeof EXPERIENCE)[number]; message?: string }`
  - `parseJoin(input: unknown): { ok: true; data: Application } | { ok: false; spam?: boolean; errors?: Record<string, string> }`
  - `buildJoinMessage(a: Application): string`
  - `joinSubject(a: Application): string`
- Produces (`email.ts`): `sendJoinEmail(a: Application): Promise<boolean>`
- Produces the route `POST /api/join`, which returns:

  | Status | When |
  |---|---|
  | 200 `{ ok: true }` | accepted |
  | 400 | bad JSON |
  | 413 | over 4,000 bytes |
  | 422 `{ ok: false, errors }` | invalid fields |
  | 429 | after 5 requests in 10 minutes from one IP |
  | 502 | the email failed |

- [ ] **Step 1: Write the failing tests** in `src/lib/join/join.test.ts`

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildJoinMessage, joinSubject, parseJoin } from './join.ts'

const valid = { name: ' Ravi Meena ', phone: '+91 98290 12345', city: ' Pune ', role: 'RO technician', skills: ['RO', 'Chimney', 'RO'], experience: '3–5', message: 'Have my own bike', website: '' }

test('parseJoin returns clean data for a valid application', () => {
  const r = parseJoin(valid)
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(r.data, { name: 'Ravi Meena', phone: '9829012345', city: 'Pune', role: 'RO technician', skills: ['RO', 'Chimney'], experience: '3–5', message: 'Have my own bike' })
})

test('parseJoin treats empty optional fields as not given', () => {
  const r = parseJoin({ ...valid, skills: [], experience: '', message: '' })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(Object.keys(r.data).sort(), ['city', 'name', 'phone', 'role', 'skills'])
})

test('parseJoin requires a name, a mobile, a city and a role', () => {
  for (const k of ['name', 'phone', 'city', 'role']) {
    const r = parseJoin({ ...valid, [k]: '' })
    assert.equal(r.ok, false, k)
    if (r.ok) return
    assert.ok(r.errors?.[k], k)
  }
})

test('parseJoin rejects values outside the lists and overlong text', () => {
  assert.equal(parseJoin({ ...valid, role: 'Manager' }).ok, false)
  assert.equal(parseJoin({ ...valid, skills: ['Plumbing'] }).ok, false)
  assert.equal(parseJoin({ ...valid, skills: Array(7).fill('RO') }).ok, false)
  assert.equal(parseJoin({ ...valid, experience: '10+' }).ok, false)
  assert.equal(parseJoin({ ...valid, city: 'x'.repeat(61) }).ok, false)
  assert.equal(parseJoin({ ...valid, message: 'x'.repeat(501) }).ok, false)
})

test('parseJoin flags a filled honeypot and drops unknown fields', () => {
  const spam = parseJoin({ ...valid, website: 'http://spam.example' })
  assert.equal(spam.ok, false)
  if (spam.ok) return
  assert.equal(spam.spam, true)
  const r = parseJoin({ name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Freelancer', isAdmin: true, to: 'x@y.z' })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(r.data, { name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Freelancer', skills: [] })
})

test('buildJoinMessage lists only what was given', () => {
  const r = parseJoin(valid)
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.equal(buildJoinMessage(r.data),
    'Hi Bharat Volt, I would like to work with you.\nName: Ravi Meena\nCity: Pune\nI am a: RO technician\nSkills: RO, Chimney\nExperience: 3–5 years\nHave my own bike')
  assert.equal(buildJoinMessage({ name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Freelancer', skills: [], experience: 'Under 1' }),
    'Hi Bharat Volt, I would like to work with you.\nName: Ravi\nCity: Pune\nI am a: Freelancer\nExperience: under 1 year')
})

test('joinSubject names the role and city on one line', () => {
  assert.equal(joinSubject({ name: 'Ravi', phone: '9829012345', city: 'Navi\nMumbai', role: 'Service partner', skills: [] }),
    'Partner application: Service partner, Navi Mumbai')
})
```

- [ ] **Step 2: Run the tests and watch them fail**

Run: `node --test src/lib/join/join.test.ts`

Expected: FAIL, because the module `./join.ts` is missing.

- [ ] **Step 3: Implement**
  - **`join.ts`:** a zod schema shaped like the one in `enquiry.ts`:
    - name: 2–60 characters
    - phone: checked with `normalizePhone`, with the enquiry form's error message
    - city: trimmed, 2–60 characters
    - role: `z.enum(ROLES)`
    - skills: optional `z.array(z.enum(SKILLS)).max(6)`, de-duplicated, `[]` when absent
    - experience: optional `z.enum(EXPERIENCE)`
    - message: optional, up to 500 characters
    - `website`: the honeypot
    - An empty `experience` or `message` counts as not given. zod drops unknown fields by default.
  - **`buildJoinMessage`:**
    - Line order: `Hi Bharat Volt, I would like to work with you.`, then `Name:`, `City:` and `I am a:`.
    - Then `Skills:` (comma-joined), only if there are any.
    - Then `Experience:`, only if given. Its value is `under 1 year` for 'Under 1', otherwise `<value> years`.
    - Then the message on its own line.
    - Lines are joined with `\n`. There is no phone line, because WhatsApp shows the sender.
  - **`joinSubject`:**
    - `Partner application: <role>, <city>`
    - Runs of whitespace collapse to one space.
    - It is cut to 140 characters, like the enquiry subject.
  - **`email.ts`:**
    - Move the Resend call, the HTML table and the logging out of `sendEnquiryEmail` into one private helper. It takes a log tag, a subject, the rows and the phone.
    - `sendEnquiryEmail` output stays byte-for-byte the same.
    - `sendJoinEmail` sends the rows Name, Phone (`+91 …`), City, Role, Skills, Experience and Message, with `joinSubject` as the subject and `[join]` as the log tag.
    - No log line carries personal data.
  - **`route.ts`:**
    - The same shape as `src/app/api/enquiry/route.ts`.
    - Its own limiter instance: 5 requests per 10 minutes.
    - `MAX_BYTES = 4_000`.
    - Uses `parseJoin` and `sendJoinEmail`.
    - The 429 text is "Too many applications, try again later".

- [ ] **Step 4: Run the tests, then check the route**

Run: `node --test src/lib/join/join.test.ts`. Expected: PASS.

Then, against the dev server, run this from the scratchpad. `big.json` holds 5,000 characters.

```bash
B=http://localhost:3000/api/join; H='content-type: application/json'
node -e "process.stdout.write(JSON.stringify({ name: 'x'.repeat(5000) }))" > big.json
curl -s -w ' %{http_code}\n' -X POST $B -H "$H" --data-binary @big.json
curl -s -w ' %{http_code}\n' -X POST $B -H "$H" -d '{"name":"Bot","phone":"9829012345","city":"Pune","role":"Freelancer","website":"x"}'
curl -s -w ' %{http_code}\n' -X POST $B -H "$H" -d '{"name":"Ravi","phone":"123","city":"Pune","role":"Freelancer"}'
curl -s -w ' %{http_code}\n' -X POST $B -H "$H" -d 'not json'
curl -s -w ' %{http_code}\n' -X POST $B -H "$H" -d '{"name":"Ravi","phone":"9829012345","city":"Pune","role":"Freelancer"}'
curl -s -w ' %{http_code}\n' -X POST $B -H "$H" -d '{}'
```

Expected, in order:
1. `413`
2. `{"ok":true} 200`
3. `422`, with `errors.phone`
4. `400`
5. `{"ok":true} 200`
6. `429`

The dev log shows `[join] received (email not configured, nothing sent)` once, with no name or number. The limiter keeps its count for 10 minutes: restart the dev server before running the block again.

- [ ] **Step 5: Ask the owner, then commit:** `feat: POST /api/join for partner applications`

### Task 3: The `/join` page and privacy

**Files:**
- Create: `src/app/join/page.tsx` and `src/components/join/join-form.tsx`.
- Modify:
  - `src/components/enquiry/enquiry.tsx`, to export `Field`
  - `src/app/privacy/page.tsx`
  - `src/app/sitemap.ts:7`
  - `scripts/verify-site.mjs`

**Interfaces:**
- Consumes:
  - From Task 2: `ROLES`, `SKILLS`, `EXPERIENCE`, `parseJoin` and `buildJoinMessage`.
  - `whatsappUrl`, from `enquiry.ts`.
  - `site.whatsapp`.
- Produces:
  - the page `/join`
  - `Field`, exported from `enquiry.tsx` with its signature unchanged
  - the anchor `/privacy#applications`

- [ ] **Step 1: Write the failing checks** in `scripts/verify-site.mjs`
  - **`/join` server HTML** contains:
    - "Work with Bharat Volt"
    - "Send on WhatsApp"
    - "We use these details only to contact you about working with us."
    - `href="/privacy#applications"`
  - **`/privacy` server HTML:**
    - Contains `id="applications"`.
    - Contains "We share your name, number and address only with the technician or service partner who visits you, and only for that visit."
    - Does not contain "We do not sell or share your details with anyone else".
  - **`/sitemap.xml`** contains `/join</loc>`.
  - **Sideways scroll:** `/join` joins the sideways-scroll loop at 390 and 1366 px.
  - **The form at 390 px,** with `window.open` stubbed by `page.addInitScript(() => { window.open = u => { window.__opened = String(u); return null } })`:
    - Submitting it empty shows "Enter your name", "Enter a 10-digit mobile number", "Enter your city" and "Choose what you do", and opens nothing.
    - Fill Name "Ravi", number "98290 12345", city "Pune" and role "Freelancer", then submit. Then:
      - `__opened` equals `https://wa.me/919649455856?text=` + `encodeURIComponent('Hi Bharat Volt, I would like to work with you.\nName: Ravi\nCity: Pune\nI am a: Freelancer')`.
      - The page shows "WhatsApp opened in a new tab with your application. Press send there and we will call you."

- [ ] **Step 2: Run the checks against the dev server and watch them fail**

Expected: FAIL, because `/join` returns 404 and the privacy text is missing.

- [ ] **Step 3: Implement**
  - **`page.tsx`:**
    - Metadata (plan's call):
      - title `Work with us`
      - description "RO and appliance technicians, service partners and freelancers: work with Bharat Volt in your city. Apply on WhatsApp."
    - `PageHeader` with the spec §1b title and lead.
    - Then "Who we are looking for" (four items) and "How it works" (three numbered steps), in the spec §1b copy.
    - On desktop the form sits in a card beside them.
  - **`join-form.tsx`** (`'use client'`):
    - The fields of spec §1b, built with `Field` and native inputs.
    - Role, Skills and Years of experience each go in a `fieldset` with a `legend`. Role and experience are radios; skills are checkboxes.
    - A hidden honeypot named `website`.
    - Error texts: "Enter your name", "Enter a 10-digit mobile number", "Enter your city" and "Choose what you do" (role).
    - On submit, run `parseJoin` and show any errors. If it passes:
      1. Send a keepalive POST to `/api/join`, ignoring errors.
      2. Call `window.open(whatsappUrl(site.whatsapp, buildJoinMessage(data)), '_blank', 'noopener,noreferrer')`.
      3. Show the spec's after-sending text with "Open WhatsApp again".
    - Under the button: the spec's line, with "Privacy" linking to `/privacy#applications`.
  - **`privacy/page.tsx`:**
    - Replace the sharing sentence with the spec §1b text.
    - After "How we use it", add `<h2 id="applications">Applications</h2>` with these two paragraphs:
      - "When you apply on our Work with us page, we receive your name, WhatsApp number, city, the work you do, your skills, your experience and any message you add. The form opens WhatsApp with your application and also sends it to our shop email."
      - "We use these details only to contact you about working with us. We keep them for up to 12 months, and delete them sooner if you ask us on WhatsApp."
    - "Last updated" becomes the day of the change, written "D Month YYYY".
    - The description becomes "What Bharat Volt does with the details you send in an enquiry or an application."
  - **`sitemap.ts`:** add `/join`.

- [ ] **Step 4: Run everything and watch it pass**

Run verify-site against the dev server, then `npm test`, then typecheck, then lint.

Expected: all ok.

- [ ] **Step 5: Ask the owner, then commit:** `feat: /join for technicians and partners; privacy covers partners and applications`

### Task 4: "Where we work" on Home

**Files:**
- Create: `src/lib/coverage.ts`, `src/lib/coverage.test.ts` and `src/components/home/where-we-work.tsx`.
- Modify:
  - `src/app/page.tsx:123-127`: replace the "Visit the showroom" section, and drop the `VisitCard` import
  - `scripts/verify-site.mjs`

**Interfaces:**
- Consumes:
  - `coverageList`, `mapsUrl` and `branchMapsUrl`, from `src/config/site.ts`
  - `whatsappUrl`
- Produces: `cityCheckMessage(input: string): string | null`

- [ ] **Step 1: Write the failing tests**

`src/lib/coverage.test.ts`:

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cityCheckMessage } from './coverage.ts'

const ASK = 'Hi Bharat Volt, do you fit and service RO purifiers in '

test('the city check asks about the trimmed city', () => {
  assert.equal(cityCheckMessage('  Pune '), `${ASK}Pune?`)
  assert.equal(cityCheckMessage('Navi   Mumbai'), `${ASK}Navi Mumbai?`)
})

test('an empty city gives no message, so the field can ask for one', () => {
  assert.equal(cityCheckMessage(''), null)
  assert.equal(cityCheckMessage(' \t '), null)
})

test('the city is capped at 60 characters without splitting an emoji', () => {
  const city = (m: string | null) => m!.slice(ASK.length, -1)
  assert.equal(city(cityCheckMessage('x'.repeat(80))), 'x'.repeat(60))
  const m = cityCheckMessage('a'.repeat(59) + '😀😀')
  assert.equal(city(m), 'a'.repeat(59) + '😀')
  assert.doesNotThrow(() => encodeURIComponent(m!))
})
```

Add these to `scripts/verify-site.mjs`:
- **`/` server HTML:**
  - Contains "Started in Jaipur. Growing across India." and "We tell you before you pay whether a technician can reach you."
  - Contains `href="/join"`.
  - Does not contain "Visit the showroom".
- **The city check at 390 px,** with `window.open` stubbed as in Task 3:
  - With the field empty, "Check on WhatsApp" opens nothing and shows "Enter your city".
  - With "Pune", it opens `https://wa.me/919649455856?text=Hi%20Bharat%20Volt%2C%20do%20you%20fit%20and%20service%20RO%20purifiers%20in%20Pune%3F`.

- [ ] **Step 2: Run and watch it fail**

Run: `node --test src/lib/coverage.test.ts`, then verify-site against the dev server.

Expected: FAIL, because the module is missing and Home has no city check.

- [ ] **Step 3: Implement**
  - **`cityCheckMessage`:**
    1. Collapse runs of whitespace to one space and trim.
    2. If the result is empty, return `null`.
    3. Cap it at 60 code points with `Array.from(…).slice(0, 60).join('')`, then trim again.
    4. Return `${ASK}<city>?`.
  - **`where-we-work.tsx`** (`'use client'`, `id="where-we-work"`):
    - The spec §1 sketch, word for word.
    - The coverage sentence interpolates `coverageList`.
    - The field sits in a `<form>`. Submitting with no city shows "Enter your city" and focuses the field.
    - Otherwise it calls `window.open(whatsappUrl(site.whatsapp, message), '_blank', 'noopener,noreferrer')`. Nothing goes to our server.
    - In "Stores: Jhotwara, Jaipur · Vasai-Virar", each store links to its Maps URL, opening in a new tab.
    - "Work with us" links to `/join`, with a lucide `ArrowRight` that is `aria-hidden`.
  - **`page.tsx`:** the new section takes the place of "Visit the showroom", in the same position.

- [ ] **Step 4: Run and watch it pass**

Run the tests, verify-site, typecheck and lint.

Expected: all green.

- [ ] **Step 5: Ask the owner, then commit:** `feat: Where we work on Home, with a WhatsApp city check`

### Task 5: `/pricing`, and each page shows only its own plans

**Files:**
- Modify: `src/content/plans.ts`, `src/content/plans.test.ts`, `src/content/site-content.ts` and `src/content/site-content.test.ts`.
- Modify: `src/components/ro/plan-cards.tsx` and `src/components/blocks.tsx`.
- Create: `src/app/pricing/page.tsx`.
- Modify:
  - `src/app/page.tsx:60-64`
  - `src/app/ro/page.tsx:55-58`
  - `src/app/services/page.tsx:30-33`
  - `src/app/products/[slug]/page.tsx:64-69,98`
  - `src/app/sitemap.ts`
  - `scripts/verify-site.mjs`

**Interfaces:**
- Consumes: `coverageList` (Task 1).
- Produces:
  - `pickPlans(slugs: Plan['slug'][]): Plan[]`, in `plans.ts`
  - `faqsByQuestion(questions: string[]): { q: string; a: string }[]`. It throws `Error('No FAQ: <question>')`.
  - `PlanCards({ slugs }: { slugs: Plan['slug'][] })`. `slugs` is required, and the old `order` prop is removed.
  - `PlanCompact({ slug }: { slug: Plan['slug'] })`: the name, price with period, note and "Start this plan"
  - `FaqList({ items }: { items?: { q: string; a: string }[] })`. It defaults to every FAQ, and the unused `limit` prop is removed.

- [ ] **Step 1: Write the failing tests**

`src/content/plans.test.ts` (add):

```ts
test('pickPlans returns the plans asked for, in that order', () => {
  assert.deepEqual(pickPlans(['ro-annual', 'ro-rental']).map(p => p.slug), ['ro-annual', 'ro-rental'])
  assert.deepEqual(pickPlans(['aerixa-annual']).map(p => p.name), ['Aerixa Service Plan'])
})
```

`src/content/site-content.test.ts` (add):

```ts
test('faqsByQuestion picks the plan questions in order and fails on a renamed one', () => {
  const qs = ['Why are purifier prices not shown?', 'How does the RO rental work?']
  assert.deepEqual(faqsByQuestion(qs).map(f => f.q), qs)
  assert.throws(() => faqsByQuestion(['Gone?']), /No FAQ: Gone\?/)
})
```

Add these server HTML checks to `scripts/verify-site.mjs`:

| Page | Contains | Does not contain |
|---|---|---|
| `/pricing` | "RO Rental Plan", "RO Annual Service Plan", "Aerixa Service Plan", "The same plan prices in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar.", `id="ro"`, `id="aerixa"`, "Questions about plans", "How does the RO rental work?" | |
| `/` and `/ro` | "RO Rental Plan", "RO Annual Service Plan" | "Aerixa Service Plan" |
| `/services` | "Fixed-price plans for RO and Aerixa.", `href="/pricing"` | "Start this plan" |
| `/products/brio` | "See RO pricing", `href="/pricing#ro"` | |
| `/products/aerixa-kagu-chimney` | "Aerixa Service Plan", "Start this plan" | |
| `/sitemap.xml` | `/pricing</loc>` | |

Also add `/pricing` to the sideways-scroll loop.

- [ ] **Step 2: Run and watch it fail**

Run: `node --test src/content/plans.test.ts src/content/site-content.test.ts`, then verify-site.

Expected: FAIL, because the exports are missing and `/pricing` returns 404.

- [ ] **Step 3: Implement**
  - **`pickPlans` and `faqsByQuestion`,** as in the interfaces above.
  - **`PlanCards`:**
    - Renders `pickPlans(slugs)`.
    - The grid follows the count: 2 cards use `md:grid-cols-2`, 3 use `lg:grid-cols-3`, and 1 uses `max-w-xl`.
  - **`/pricing`:**
    - Spec §2, in the spec's order.
    - The two sections have `id="ro"` and `id="aerixa"`, with `scroll-mt-16`.
    - The coverage line is `` `The same plan prices in ${coverageList}.` ``
    - The button row: `<EnquireButton product="RO purifier price">Ask today's purifier price</EnquireButton>`.
    - `FaqList items={faqsByQuestion([...the two questions])}`.
    - Metadata as in the spec.
  - **Home:**
    - `PlanCards slugs={['ro-rental', 'ro-annual']}`.
    - The section header's action links "All pricing" to `/pricing`, with an `ArrowRight` that is `aria-hidden`.
  - **`/ro`:** the same slugs, with no link.
  - **`/services` `#plans`:**
    - The title "Service plans" stays.
    - The lead becomes "Fixed-price plans for RO and Aerixa."
    - The action is an outline button "See pricing" linking to `/pricing`.
    - Remove the `PlanCards` import.
  - **RO product page:** the link becomes "See RO pricing", pointing to `/pricing#ro`.
  - **Aerixa product page:** `<PlanCompact slug="aerixa-annual" />` goes in the `note`, after its paragraph, only when `p.brand === 'Aerixa'`.
  - **`sitemap.ts`:** add `/pricing`.

- [ ] **Step 4: Run and watch it pass**

Run `npm test`, verify-site, typecheck and lint.

Expected: all green.

- [ ] **Step 5: Ask the owner, then commit:** `feat: /pricing holds every plan; other pages show only their own`

### Task 6: Navigation

**Files:**
- Modify: `src/config/nav.ts`. Create: `src/config/nav.test.ts`.
- Modify: `src/components/layout/header.tsx`, `src/components/layout/footer.tsx` and `scripts/verify-site.mjs`.

**Interfaces:**
- Produces, each of type `{ name: string; href: string }[]`:
  - `NAV`, for the top bar
  - `MENU`, for ☰
  - `SITE_LINKS`, for the footer's Site column

- [ ] **Step 1: Write the failing tests**

`src/config/nav.test.ts`:

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MENU, NAV, SITE_LINKS } from './nav.ts'

test('top bar: six links, Pricing in place of Guides', () => {
  assert.deepEqual(NAV.map(n => [n.name, n.href]), [['Products', '/products'], ['RO purifiers', '/ro'], ['Pricing', '/pricing'], ['Services', '/services'], ['About', '/about'], ['Contact', '/contact']])
})

test('the ☰ menu lists every page in the spec order', () => {
  assert.deepEqual(MENU.map(n => [n.name, n.href]), [['Home', '/'], ['Products', '/products'], ['RO purifiers', '/ro'], ['Pricing', '/pricing'], ['Services', '/services'], ['About', '/about'], ['Guides', '/blog'], ['Contact', '/contact'], ['Work with us', '/join']])
})

test('the footer Site column adds Guides, FAQ, stories and Work with us', () => {
  assert.deepEqual(SITE_LINKS.map(n => n.name), ['Products', 'RO purifiers', 'Pricing', 'Services', 'About', 'Contact', 'Guides', 'FAQ', 'Customer stories', 'Work with us'])
})
```

Add a header check to `scripts/verify-site.mjs` on `/`.
- **Widths:** 768, 1024, 1100, 1180, 1279 and 1280 px, 800 px tall. Wait for `document.fonts.ready` before measuring.
- **Overflow:** the header's inner bar has `scrollWidth <= clientWidth`.
- **Wrapping:** check every visible link in `nav[aria-label="Main"]`, plus the `tel:` link.
  - Count text lines from the `Range.getClientRects()` of the element's text nodes. Tops more than 4 px apart are separate lines.
  - Every element must have exactly 1 line.
- **At 768 px,** only the overflow check applies.

- [ ] **Step 2: Run and watch it fail**

Run `node --test src/config/nav.test.ts`, then verify-site.

Expected:
- FAIL on `MENU` and `SITE_LINKS`, and on Pricing.
- The header overflows at 768 px; it was measured at 29 px.

- [ ] **Step 3: Implement**
  - **`nav.ts`:** the three lists.
  - **Header:**
    - The desktop nav changes from `hidden md:flex` to `hidden lg:flex`.
    - The ☰ trigger changes to `lg:hidden`.
    - The phone link changes to `hidden xl:inline-flex`.
    - Nav links and the phone link get `whitespace-nowrap`.
    - The mobile nav maps `MENU`.
  - **Footer:** the Site column maps `SITE_LINKS`.
  - **If 1024 px still overflows,** links get `lg:px-2.5 xl:px-3`. Record a ruling if you do this.

- [ ] **Step 4: Run and watch it pass**

Run `npm test` and verify-site, then screenshot `/` at 390 and 1280 px in both themes, including ☰ open at 390 px.

Expected: all ok.

- [ ] **Step 5: Ask the owner, then commit:** `feat: Pricing in the top bar; Guides and Work with us in the menu and footer; desktop nav from 1024 px`

### Task 7: `stock.json` drives RO colours and product stock

**Files:**
- Create: `src/content/stock.json`, `src/content/stock.ts` and `src/content/stock.test.ts`.
- Modify: `src/content/products.ts`, `src/content/products.test.ts` and `src/lib/ro.test.ts`.
- Rename, keeping the same images:
  - `public/products/ro/aqua-veda-black.webp` → `aqua-veda-grey-black.webp`
  - `public/products/ro/brio-black.webp` → `brio-black-copper.webp`
- Modify:
  - `scripts/cutouts.json`: the two `out` names
  - `scripts/patch.test.mjs:17`: the message
  - `src/components/home/hero-lineup.tsx:19`: the Brio path

**Interfaces:**
- Produces (`products.ts`):
  - `Colour = { label: string; swatch: string; image?: string; status: 'in-stock' | 'out-of-stock' }`
  - `Product.stock: 'in-stock' | 'out-of-stock'`. It is required on every product.
- Produces (`stock.ts`):
  - `type StockEntry = { colour: string; status: 'in-stock' | 'out-of-stock' | 'hidden'; photo: 'real' | 'none' }`
  - `type StockFile = { ro: Record<string, StockEntry[]>; products: Record<string, 'in-stock' | 'out-of-stock'> }`
  - `SWATCHES: Record<string, string>`
  - `colourImage(slug: string, colour: string): string`
  - `parseStock(raw: unknown): StockFile`. It throws `Error('stock.json: …')`.
  - `resolveColours(slug: string, entries: StockEntry[] | undefined): Colour[]`
  - `defaultImage(colours: Colour[]): string`
  - `strayStockSlugs(s: StockFile, products: { slug: string; brand: string }[]): string[]`
  - `stock: StockFile`, the live file, already parsed

**`SWATCHES`:**
- The new values were sampled from the photos on 2026-12-12. Sea Green and Blue keep today's values. Two-tone swatches are `linear-gradient(135deg, <body> 50%, <front> 50%)`.

| Colour | Value |
|---|---|
| Black | `oklch(0.197 0.004 286)` |
| White | `oklch(0.957 0.004 106.5)` |
| Grey Black | `oklch(0.45 0.004 197)` |
| Sea Green | `oklch(0.762 0.094 198.8)` |
| Blue | `oklch(0.698 0.09 259.2)` |
| Black & Copper, Black & Silver, White & Copper, White & Silver | Black or White for the body. The front is copper, `oklch(0.69 0.135 42)`, or silver, `oklch(0.8 0.004 270)`. |

**Starting `stock.json`:**
- New photos are `none` until Task 9 makes them.
- The products map starts empty. The spec's `aerixa-kagu-chimney` entry was only a format example.

```json
{
  "ro": {
    "aqua-grand-plus": [{ "colour": "Black", "status": "in-stock", "photo": "real" }, { "colour": "White", "status": "in-stock", "photo": "none" }],
    "aqua-veda": [{ "colour": "Grey Black", "status": "in-stock", "photo": "real" }, { "colour": "Black", "status": "in-stock", "photo": "none" }, { "colour": "Sea Green", "status": "in-stock", "photo": "none" }, { "colour": "Blue", "status": "in-stock", "photo": "none" }],
    "aquatica": [{ "colour": "Black", "status": "in-stock", "photo": "real" }, { "colour": "White", "status": "in-stock", "photo": "real" }],
    "ai-qua": [{ "colour": "Black", "status": "in-stock", "photo": "real" }, { "colour": "White", "status": "in-stock", "photo": "none" }],
    "multipro": [{ "colour": "Black", "status": "in-stock", "photo": "real" }, { "colour": "White", "status": "in-stock", "photo": "real" }],
    "brio": [{ "colour": "Black & Copper", "status": "in-stock", "photo": "real" }, { "colour": "Black & Silver", "status": "in-stock", "photo": "none" }, { "colour": "White & Copper", "status": "in-stock", "photo": "none" }, { "colour": "White & Silver", "status": "in-stock", "photo": "none" }],
    "atlas": [{ "colour": "Black", "status": "in-stock", "photo": "real" }, { "colour": "White", "status": "in-stock", "photo": "real" }]
  },
  "products": {}
}
```

Write the file pretty-printed, one entry per line, so the owner can edit it.

- [ ] **Step 1: Write the failing tests**

`src/content/stock.test.ts`:

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { colourImage, defaultImage, parseStock, resolveColours, stock, strayStockSlugs, SWATCHES, type StockEntry } from './stock.ts'
import { products } from './products.ts'

const e = (colour: string, status: StockEntry['status'] = 'in-stock', photo: StockEntry['photo'] = 'real'): StockEntry => ({ colour, status, photo })

test("the spec's example parses unchanged", () => {
  const ex = { ro: { brio: [e('Black & Copper'), e('White & Silver')], 'aqua-veda': [e('Grey Black'), e('Sea Green', 'in-stock', 'none')] }, products: { 'aerixa-kagu-chimney': 'out-of-stock' } }
  assert.deepEqual(parseStock(ex), ex)
})

test('a typo fails with the place and the value', () => {
  const ro = (entries: unknown[]) => ({ ro: { atlas: entries }, products: {} })
  assert.throws(() => parseStock(ro([{ ...e('Black'), status: 'Out of stock' }])), /stock\.json: ro\.atlas\[0\]\.status .*"Out of stock"/)
  assert.throws(() => parseStock(ro([e('white')])), /stock\.json: ro\.atlas\[0\]\.colour .*"white"/)
  assert.throws(() => parseStock(ro([{ ...e('White'), photo: 'yes' }])), /stock\.json: ro\.atlas\[0\]\.photo .*"yes"/)
  assert.throws(() => parseStock(ro([e('White'), e('White')])), /stock\.json: ro\.atlas lists "White" twice/)
  assert.throws(() => parseStock({ ro: {}, products: { brio: 'hidden' } }), /stock\.json: products\.brio .*"hidden"/)
  assert.throws(() => parseStock([]), /stock\.json/)
})

test('the image path comes from the slug and the colour', () => {
  assert.equal(colourImage('brio', 'White & Silver'), '/products/ro/brio-white-silver.webp')
  assert.equal(colourImage('aqua-veda', 'Grey Black'), '/products/ro/aqua-veda-grey-black.webp')
})

test('hidden colours vanish; colours without a photo stay, without an image', () => {
  assert.deepEqual(resolveColours('atlas', [e('Black'), e('White', 'hidden'), e('Blue', 'out-of-stock', 'none')]), [
    { label: 'Black', swatch: SWATCHES.Black, image: '/products/ro/atlas-black.webp', status: 'in-stock' },
    { label: 'Blue', swatch: SWATCHES.Blue, status: 'out-of-stock' },
  ])
})

test('a model needs at least one visible colour with a photo', () => {
  assert.throws(() => resolveColours('atlas', [e('Black', 'hidden'), e('White', 'in-stock', 'none')]), /stock\.json: atlas has no visible colour with a photo/)
  assert.throws(() => resolveColours('atlas', undefined), /stock\.json: no colours for atlas/)
})

test('default photo: the first in-stock colour with a photo, else the first with a photo', () => {
  assert.equal(defaultImage(resolveColours('atlas', [e('Black', 'out-of-stock'), e('White')])), '/products/ro/atlas-white.webp')
  assert.equal(defaultImage(resolveColours('atlas', [e('Black', 'out-of-stock'), e('White', 'out-of-stock')])), '/products/ro/atlas-black.webp')
})

test('stray slugs are caught', () => {
  const s = parseStock({ ro: { brio: [e('Black & Copper')], 'aerixa-kagu-chimney': [e('Black')], nope: [e('Black')] }, products: { ghost: 'out-of-stock' } })
  assert.deepEqual(strayStockSlugs(s, products).sort(), ['aerixa-kagu-chimney', 'ghost', 'nope'])
})

test('the live stock.json names only real products', () => {
  assert.deepEqual(strayStockSlugs(stock, products), [])
})
```

`src/content/products.test.ts`:
- Replace the body of "every RO model has a series, features and a default colour with a photo" with: `p.series` and `p.features` are set, and `assert.equal(p.image, defaultImage(p.colours!))`.
- Add: "every product carries a stock state", meaning `p.stock` is `'in-stock'` or `'out-of-stock'`.

`src/lib/ro.test.ts`:
- Live stock changes whenever the owner edits it, so a test of the live data would fail on a legitimate edit.
- Rewrite three tests on fixtures: "photo-less colours are not switchable", "enquiry label names the colour only when there is a choice" and "know-more message carries the chosen colour". Task 8 reuses the fixtures.

```ts
const c = (label: string, status: Colour['status'] = 'in-stock', photo = true): Colour =>
  ({ label, swatch: SWATCHES[label], status, ...(photo ? { image: colourImage('atlas', label) } : {}) })
const model = (colours: Colour[], stock: Product['stock'] = 'in-stock'): Product => ({ ...getProduct('atlas')!, colours, stock })
```

The assertions stay the same, rebuilt on those fixtures:
- **Photo-less colours:** `model([c('Grey Black'), c('Black', 'in-stock', false), c('Blue', 'in-stock', false)])` switches only `['Grey Black']` and lists `['Black', 'Blue']`.
- **Enquiry label:**
  - one photo colour gives `'Atlas'`
  - two photo colours with White chosen gives `'Atlas (White)'`
  - no colour chosen gives `'Atlas'`
- **Know-more message:** `'Hi Bharat Volt, I would like to know the price and details of the Atlas (White).'`

- [ ] **Step 2: Run and watch it fail**

Run: `node --test src/content/stock.test.ts src/content/products.test.ts src/lib/ro.test.ts`

Expected: FAIL, because `./stock.ts` is missing.

- [ ] **Step 3: Implement**
  - **`stock.ts`:**
    - Import the JSON with the `with { type: 'json' }` attribute, and `import type { Colour } from './products.ts'`.
    - **`parseStock`** checks:
      - the two maps
      - every entry's `colour`, which must be a `SWATCHES` key
      - `status` and `photo`
      - no colour twice per model
      - product values
    - Every error message starts `stock.json: ` and names the path and the bad value, as the tests show.
    - **`colourImage`:** lowercase the colour, turn every run of non-alphanumerics into one `-`, and trim the dashes.
    - **`resolveColours`:**
      - Drop hidden colours.
      - Only `real` colours get `image`.
      - It throws as the tests show.
    - **`strayStockSlugs`:** `ro` keys that are not RO products, plus `products` keys that are not products.
    - `export const stock = parseStock(raw)`.
  - **`products.ts`:**
    - `import { defaultImage, resolveColours, stock, strayStockSlugs } from './stock.ts'`.
    - `ro()` drops its `colours` input:
      - `colours = resolveColours(slug, stock.ro[slug])`
      - `image = defaultImage(colours)`
      - the `Colours` spec row lists the visible colours
    - All three builders set `stock: stock.products[slug] ?? 'in-stock'`.
    - Remove the `BLACK`, `WHITE` and `img` helpers.
    - After the `products` array, throw `Error('stock.json: not a product: …')` if `strayStockSlugs(stock, products)` is not empty. This makes a bad edit fail `next build`.
  - **Renames:** rename the two webp files, then the matching `cutouts.json` `out` names and the hero path. Then `grep -rn "brio-black.webp\|aqua-veda-black" src scripts` must find nothing.

- [ ] **Step 4: Run and watch it pass**

Run `npm test` and typecheck.

Then stop the dev server, run `npx next build --webpack`, and start the dev server again.
- Expected: the build passes.
- This is the plan's one assumption about webpack and JSON import attributes. If the build rejects `with { type: 'json' }`, stop and ask the owner.

Then run verify-site. Expected: all ok.

- [ ] **Step 5: Ask the owner, then commit:** `feat: stock.json drives RO colours and product stock`

### Task 8: Stock label and colour choice on the product page

**Files:**
- Modify: `src/lib/ro.ts`, `src/lib/ro.test.ts` and `src/lib/color.test.ts:18-26`.
- Modify: `src/components/ro/colour-photo.tsx`, `src/components/product/product-viewer.tsx` and `src/components/ro/lineup.tsx`.

**Interfaces:**
- Consumes: Task 7's `Colour.status` and `Product.stock`, and the `c` and `model` fixtures.
- Produces:
  - `defaultColourIndex(p: Product): number`. It is the index, within `switchableColours(p)`, of the first in-stock colour, or 0 if none is in stock.
  - `stockNotice(p: Product, colour?: Colour): { label: string; button: string; message: string } | null`
  - `ColourPhoto` gains a `showName?: boolean` prop.

- [ ] **Step 1: Write the failing tests** in `src/lib/ro.test.ts`

```ts
test('a product out of stock says so, whatever the colour', () => {
  const p = model([c('Black'), c('White')], 'out-of-stock')
  assert.deepEqual(stockNotice(p, p.colours![0]), { label: 'Out of stock right now', button: "Ask when it's back", message: 'Hi Bharat Volt, please tell me when the Atlas is back in stock.' })
})

test('an out-of-stock colour names itself', () => {
  const p = model([c('Black'), c('White', 'out-of-stock')])
  assert.deepEqual(stockNotice(p, p.colours![1]), { label: 'White is out of stock right now', button: 'Ask when White is back', message: 'Hi Bharat Volt, please tell me when the Atlas (White) is back in stock.' })
  assert.equal(stockNotice(p, p.colours![0]), null)
})

test('default colour: the first in stock, else the first with a photo', () => {
  assert.equal(defaultColourIndex(model([c('Black', 'out-of-stock'), c('White')])), 1)
  assert.equal(defaultColourIndex(model([c('Black', 'out-of-stock'), c('White', 'out-of-stock')])), 0)
})

test('server and client agree on the default colour', () => {
  for (const p of productsIn('ro')) assert.equal(switchableColours(p)[defaultColourIndex(p)].image, p.image, p.slug)
})
```

In `src/lib/color.test.ts`, add `['destructive', 'card', 4.5]` to `PAIRS`. It passes as soon as it is added: 5.37:1 in light and 5.68:1 in dark. It pins the colours of the label.

- [ ] **Step 2: Run and watch it fail**

Run: `node --test src/lib/ro.test.ts`

Expected: FAIL, because the exports are missing.

- [ ] **Step 3: Implement**
  - **`ro.ts`:** the two functions. Use only type imports, as today.
  - **`ColourPhoto`:**
    - Start with `useState(() => defaultColourIndex(p))`.
    - Show the swatch row whenever `colours.length + others.length > 1`. A single photographed colour then still gets its swatch beside "Also in …".
    - With `showName`, the chosen colour's name sits after the swatches.
  - **`ProductViewer`:**
    - The colour starts as `switchableColours(p)[defaultColourIndex(p)]`.
    - Pass `showName` to `ColourPhoto`.
    - Under the `ColourPhoto`, inside the photo panel, put an always-present `<div role="status" aria-live="polite">`. When there is a notice it holds the label: `<p>` with `mt-3 rounded-xl border border-destructive/40 bg-card px-4 py-3 text-lg font-medium text-destructive`.
    - With a notice, the main button is a WhatsApp link. Its text is `notice.button`, and its href is `whatsappUrl(site.whatsapp, notice.message)`, opening in a new tab.
    - Without a notice, it stays "Ask price on WhatsApp".
    - "Know more on WhatsApp" is unchanged.
  - **Lineup tile:** the same default colour. No label is added there or on catalogue cards.

- [ ] **Step 4: Run and check by eye**

Run `npm test`, typecheck and lint. Expected: green.

Then copy `stock.json` to the scratchpad and check by eye at 390 and 1366 px, in both themes:
1. Set Atlas White to `out-of-stock`.
   - On `/products/atlas`: pick White. The label sits under the swatches, not on the photo, and the button reads "Ask when White is back". Its decoded href ends with the spec's message.
   - On `/ro`: no label.
2. Then set `"products": { "aerixa-kagu-chimney": "out-of-stock" }`.
   - The page shows "Out of stock right now" and "Ask when it's back".
3. Restore `stock.json` from the copy, and run `npm test`.

- [ ] **Step 5: Ask the owner, then commit:** `feat: stock label and back-in-stock button on the product page`

### Task 9: Real colour photos

**Files:**
- Create in `assets/ro-posters/`:
  - `brio-black-copper.png`, `brio-black-silver.png`, `brio-white-copper.png` and `brio-white-silver.png`
  - `ai-qua-white.jpg`
  - `SOURCES.md`
- Modify: `scripts/cutout.mjs` and `scripts/cutouts.json`. Create: `scripts/cutouts.test.mjs`.
- Create in `public/products/ro/`, and replace `brio-black-copper.webp`:
  - `brio-black-silver.webp`, `brio-white-copper.webp` and `brio-white-silver.webp`
  - `ai-qua-white.webp`
  - `aqua-grand-plus-white.webp`
- Modify: `src/content/stock.json`, and the Ai Qua and Brio text in `src/content/products.ts`.

**Interfaces:**
- Consumes: `stock` and `colourImage` from Task 7. `scripts/*.test.mjs` may import `../src/content/stock.ts`, as `icons.test.mjs` imports `manifest.ts`.
- Produces: a `cutouts.json` job option, `"alpha": "source"`. It keeps the source image's own transparency, for the makers' transparent PNGs.

- [ ] **Step 1: Download the originals into `assets/ro-posters/`**

```bash
N=https://nexuswaterpurifier.com/wp-content/uploads
curl -fsSL -o assets/ro-posters/brio-black-copper.png $N/2023/05/BRIO-3-scaled.png
curl -fsSL -o assets/ro-posters/brio-black-silver.png $N/2023/05/BRIO-2-scaled.png
curl -fsSL -o assets/ro-posters/brio-white-copper.png $N/2023/05/BRIO-6-scaled.png
curl -fsSL -o assets/ro-posters/brio-white-silver.png $N/2024/12/BRIO-PRO-7.png
curl -fsSL -o assets/ro-posters/ai-qua-white.jpg "https://rukminim2.flixcart.com/image/800/1070/xif0q/water-purifier/q/a/m/ai-qua-organic-series-nile-original-imahggqzt4chuzxy.jpeg"
```

Expected, according to sharp's metadata:

| File | Size | Alpha |
|---|---|---|
| The first three Brio PNGs | 1600×2117 | yes |
| `brio-white-silver.png` | 705×933 | yes |
| `ai-qua-white.jpg` | about 783×1070, with a white background | no |

Open each file to confirm it shows the colour its name says.

`SOURCES.md` is a table with the columns File, Image URL, Found on and Downloaded, covering every file in `assets/ro-posters/`.
- For today's posters, "Found on" reads "supplier poster, from the owner".
- For the Brio files: "nexuswaterpurifier.com, Brio product pages (SKUs BRIO0001–BRIO0004)".
- For `ai-qua-white.jpg`: "Flipkart listing, Ai-qua Organic Series (Nile)".
- `brio-black.jpg` gets the note "previous Brio source, replaced".

- [ ] **Step 2: Write the guard tests,** which pass on today's photos

`scripts/cutouts.test.mjs`:

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { colourImage, stock } from '../src/content/stock.ts'

const jobs = JSON.parse(readFileSync('scripts/cutouts.json', 'utf8'))

test('every cut-out has a transparent background and a height of at most 1000 px', async () => {
  for (const j of jobs) {
    const { data, info } = await sharp(`public/products/ro/${j.out}.webp`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const a = (x, y) => data[(y * info.width + x) * 4 + 3]
    const W = info.width - 1, H = info.height - 1
    assert.deepEqual([a(0, 0), a(W, 0), a(0, H), a(W, H)], [0, 0, 0, 0], j.out)
    assert.ok(info.height <= 1000, j.out)
  }
})

test('every real photo in stock.json has a cut-out job, so it can be rebuilt', () => {
  const outs = new Set(jobs.map(j => `/products/ro/${j.out}.webp`))
  for (const [slug, entries] of Object.entries(stock.ro)) {
    for (const e of entries) if (e.photo === 'real') assert.ok(outs.has(colourImage(slug, e.colour)), `${slug} ${e.colour}`)
  }
})
```

Run: `node --test scripts/cutouts.test.mjs`

Expected: PASS. These guard the change made in the next step.

- [ ] **Step 3: Mark the six new photos `real` and watch the tests fail**

In `stock.json`, change these colours from `none` to `real`:
- Aqua Grand+ White
- Ai-qua White
- Brio Black & Silver, White & Copper and White & Silver

Brio Black & Copper is already `real`.

Run: `npm test`

Expected: FAIL in "every colour image exists under public/" and "every real photo in stock.json has a cut-out job".

- [ ] **Step 4: Make the cut-outs**
  - **`cutout.mjs`:** a job with `"alpha": "source"` keeps the alpha it already read from the source, and skips background removal. Document the option in the file's header comment.
  - **`cutouts.json`:** add or replace these jobs:

    | Job | Source |
    |---|---|
    | `brio-black-copper` | Now from `brio-black-copper.png` |
    | `brio-black-silver`, `brio-white-copper`, `brio-white-silver` | The matching PNG |
    | `ai-qua-white` | The Flipkart JPEG |
    | `aqua-grand-plus-white` | The existing `aqua-grand-plus-white.jpg` poster |

    - The four Brio jobs use `"alpha": "source"`. Their `patch` rects paint over the "World's No.1 Copper RO" badge.
    - The Aqua Grand+ job patches the box that overlaps the unit's left edge.
    - Crop boxes, shapes and patch rects are the builder's call.
  - Run `npm run cutouts brio-black-copper,brio-black-silver,brio-white-copper,brio-white-silver,ai-qua-white,aqua-grand-plus-white`.

- [ ] **Step 5: Run and watch it pass, then build the contact sheet**

Run: `npm test`

Expected: green, including the transparency, badge-patch and real-photo tests.

Then build a contact sheet with sharp in the scratchpad. Show each new cut-out on a checkerboard next to its original, labelled with its colour. Then:
- Look at it for leftover badges and background, and for missing parts of the unit.
- Show it to the owner. The spec requires the owner's review before release, meaning before any push.
- If the owner rejects a cut-out:
  - set that colour back to `none`
  - delete its webp and its job
  - record a ruling

- [ ] **Step 6: Change the product text**

Use the exact strings in spec §3, "Product text that changes with the colours":
- Ai Qua: the description and the feature.
- Brio: the tagline, the description and the feature.

Then run `npm test` and screenshot:
- the hero on `/` at 390 and 1366 px. The new Brio photo stands where the old one did, at a similar size.
- `/products/brio`, `/products/ai-qua` and `/products/aqua-grand-plus` in both themes.

- [ ] **Step 7: Ask the owner, then commit:** `feat: real colour photos for Brio, Ai Qua and Aqua Grand+ from the makers`

### Task 10: Journey data

**Files:**
- Modify: `src/lib/stages.ts`, `src/lib/stages.test.ts`, `src/lib/count.ts` and `src/lib/count.test.ts`.

**Interfaces:**
- Produces:
  - `JOURNEY: { n: string; title: string; line: string; chips: string[]; tds: number; reading: string }[]`. Stops 01–03 are built from `STAGE_GROUPS`.
  - `GLASS_STATES: { murky: number; large: number; dots: number; sparkles: number; check: number }[]`. Index *i* is stop *i*, and each value is a layer opacity.
  - `countBetween(from: number, to: number, t: number): number`. It clamps `t` to [0, 1] and rounds.

- [ ] **Step 1: Write the failing tests**

```ts
test('five stops, from tap water to tested water', () => {
  assert.deepEqual(JOURNEY.map(s => [s.n, s.title]), [['00', 'Your tap water'], ['01', 'Catches the dirt'], ['02', 'Makes it safe'], ['03', 'Gives back taste'], ['04', 'Clean, tested water']])
  assert.deepEqual(JOURNEY.map(s => s.tds), [900, 900, 40, 110, 110])
  assert.deepEqual(JOURNEY.map(s => s.reading), ['TDS 900 ppm (example)', 'TDS still 900 ppm: dirt is not TDS', 'TDS 40 ppm', 'TDS 110 ppm', 'TDS 110 ppm, tested'])
  assert.deepEqual(JOURNEY.flatMap(s => s.chips), STAGES.map(s => s.name))
  assert.equal(JOURNEY[0].line, 'Borewell, tanker or municipal: it can look clear and still carry dirt, dissolved salts, chlorine and germs.')
  assert.equal(JOURNEY[4].line, 'Your technician tests the water in front of you before leaving.')
})

test('the glass clears stop by stop', () => {
  assert.deepEqual(GLASS_STATES, [
    { murky: 1, large: 1, dots: 1, sparkles: 0, check: 0 },
    { murky: 0.35, large: 0, dots: 0.6, sparkles: 0, check: 0 },
    { murky: 0, large: 0, dots: 0, sparkles: 0, check: 0 },
    { murky: 0, large: 0, dots: 0, sparkles: 1, check: 0 },
    { murky: 0, large: 0, dots: 0, sparkles: 1, check: 1 },
  ])
})
```

The sparkles stay on at stop 04, because the water keeps its minerals. That is the plan's call; the spec names only the check mark.

In `count.test.ts`:

```ts
test('countBetween runs from one reading to the next', () => {
  assert.equal(countBetween(900, 40, 0), 900)
  assert.equal(countBetween(900, 40, 0.5), 470)
  assert.equal(countBetween(900, 40, 1), 40)
  assert.equal(countBetween(40, 110, 2), 110)
  assert.equal(countBetween(40, 110, -1), 40)
})
```

- [ ] **Step 2: Run and watch it fail**

Run: `node --test src/lib/stages.test.ts src/lib/count.test.ts`

Expected: FAIL, because the exports are missing.

- [ ] **Step 3: Implement** the three exports. Keep `STAGE_GROUPS` and its tests.

- [ ] **Step 4: Run and watch it pass**

Run: `npm test`

Expected: green.

- [ ] **Step 5: Ask the owner, then commit:** `feat: journey stops, glass states and reading count`

### Task 11: Inside the purifier: one glass, five stops

**Files:**
- Create: `src/components/inside/glass.tsx`.
- Rewrite: `src/components/inside/inside-purifier.tsx`.
- Modify: `src/app/globals.css` and `scripts/verify-site.mjs`.

**Interfaces:**
- Consumes: `JOURNEY`, `GLASS_STATES` and `countBetween`, from Task 10.
- Produces: `Glass({ state, size, className }: { state: number; size: 'lg' | 'sm'; className?: string })`. It renders `<svg aria-hidden="true" data-glass={size} data-state={state}>`.

- [ ] **Step 1: Write the failing checks** in `scripts/verify-site.mjs`
  - **`/` server HTML** contains:
    - "Your tap water" and "Clean, tested water"
    - "TDS 900 ppm (example)" and "TDS 110 ppm, tested"
    - "Example readings. Your water is different, and your technician tests yours."
    - the existing "Catches the dirt", "Alkaline and Zinc", "2,500" and "12–15"
  - **The two existing Inside markup checks,** "no opacity 0" and "water line drawn," now skip the glass SVGs. Remove `<svg[^>]*data-glass[\s\S]*?</svg>` from the slice before testing, because glass layers are meant to sit at opacity 0.
  - **At 390 px on `/` and `/ro`:**
    - Nothing in `#inside` is sticky; this check already exists.
    - The section is at most 2.5 screens tall. The old limit was 2.
  - **At 1366 px on `/` and `/ro`:**
    - The section is at most 3 screens tall.
    - Some element in `#inside` has `position: sticky`.
    - After `document.querySelector('[data-stop="2"]').scrollIntoView({ block: 'center' })` and a 900 ms wait, `[data-glass="lg"]` has `data-state="2"`.
  - **Reduced motion:** open a page with `reducedMotion: 'reduce'` at 390 and at 1366 px, and scroll through. Then `document.getAnimations()` has no animation whose target is inside `#inside` and whose `playState` is `'running'`.
  - **Motion allowed, at 390 px:** with `#inside` scrolled into view, at least one running animation targets a `.journey-lift` element. This proves the parallax is there.

- [ ] **Step 2: Run against the dev server and watch it fail**

Expected: FAIL, because the new strings, `data-stop` and `data-glass` are missing.

- [ ] **Step 3: Implement**
  - **`globals.css`:**
    - Add `--water-murky: oklch(0.6 0.04 70 / 0.35);` to both `:root` and `.dark`.
    - After the existing reduced-motion block, add:

    ```css
    /* Journey parallax: scroll-driven, transform only, off without support or with reduced motion */
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        #inside { view-timeline-name: --inside; }
        .journey-drift { animation: journey-drift linear both; animation-timeline: --inside; }
        .journey-lift { animation: journey-lift linear both; animation-timeline: view(); }
      }
    }
    @keyframes journey-drift { from { transform: translateY(4px); } to { transform: translateY(-4px); } }
    @keyframes journey-lift { from { transform: translateY(6px); } to { transform: translateY(-6px); } }
    ```

    - `journey-drift` is timed by the whole section, because the desktop glass is sticky and its own view timeline would stand still.
  - **`Glass`:**
    - An SVG with a `viewBox` of `0 0 120 160`.
    - One `motion.g` per layer in `GLASS_STATES[state]`. Framer animates `opacity` only, with `initial={false}` and `transition={{ duration: reduce ? 0 : 0.6 }}`.
    - Particle coordinates are fixed in the file, with no `Math.random`, so the server and client match.
    - Each particle layer sits inside a plain `<g className="journey-drift">`, so CSS and framer never write the same `transform`.
    - Colours come from tokens only:

      | Part | Colour |
      |---|---|
      | Outline | `color-mix(in oklab, var(--foreground) 30%, transparent)` |
      | Water | `var(--tint)` |
      | Murk | `var(--water-murky)` |
      | Particles and dots | `var(--muted-foreground)` |
      | Sparkles and check | `var(--primary)` |

    - The drawing itself is the builder's call, within the spec §4 states.
  - **`InsidePurifier`:**
    - The section's `id`, `aria-labelledby`, title and lead are unchanged.
    - **From `lg` up,** it has two columns:
      - **The glass column** is `hidden lg:block`. It holds an `aria-hidden` `lg:sticky lg:top-24` box with `<Glass size="lg" state={active} />` and a TDS readout.
      - **The readout** counts with `countBetween(previous tds, JOURNEY[active].tds, t)`. `t` comes from framer's `animate(0, 1, { duration: 0.6 })`, and the readout jumps when motion is reduced.
    - **The stops** are one `<ol>`, rendered once for every width. Each item is a `<li data-stop={i}>` holding, in order:
      1. `<div className="journey-lift lg:hidden"><Glass size="sm" state={phoneState} /></div>`
      2. `n`, the title (`h3`) and the line
      3. the chips, with today's chip style and stagger
      4. the reading in mono
    - **The phone water line and dots** stay as they are in today's `Job`.
    - **The active stop:** each `li` uses `useInView(ref, { margin: '-50% 0px -50% 0px' })` and calls `setActive(i)` when it becomes true. With no JS, `active` is 0.
    - **The phone glass state:**
      - The server renders `i`.
      - After mount, a card that is off-screen while motion is allowed is armed to `max(i - 1, 0)`. It plays to `i` once it is half in view (`once`), using today's `armed` pattern.
      - Reduced motion never arms.
    - **The footnote,** in the spec text, sits after the list.
    - **Height:** keep phone cards compact enough for the 2.5-screen check, with the small glass beside the text rather than above it.

- [ ] **Step 4: Run and watch it pass**

Run verify-site against the dev server. Then screenshot `/` at 390 and 1366 px in both themes into the scratchpad: the top, the middle, and the end of `#inside`.

Then run `npm test`, typecheck and lint.

Expected: all green.

- [ ] **Step 5: Ask the owner, then commit:** `feat: Inside the purifier as one glass and five stops, with CSS parallax`

### Task 12: Release check

- [ ] **Step 1: Run the full suite on a production build**

Stop the dev server, then run:
1. `npx next build --webpack`
2. `npx next start -p 3100`
3. `node scripts/verify-site.mjs http://localhost:3100 <scratchpad>/shots`

Also run `npm test`, `npm run typecheck` and lint, then `npm audit --omit=dev`, and report its result.

Expected:
- Exit 0, with every verify-site check `ok`.
- No new audit findings compared with today.

- [ ] **Step 2: Have the owner look**

Show the owner:
- the Task 9 contact sheet
- the screenshots of `/`, `/pricing`, `/join`, `/products/brio` and `/products/aqua-veda` at 390 and 1366 px

Push only when the owner asks.
