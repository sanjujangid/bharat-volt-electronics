/**
 * Checks a running production build of the site:
 *   0. no page in the sitemap, nor the manifest, has a title or description
 *      that frames the business as two cities (fetch only, before the browser);
 *   1. no 3D: no WebGLRenderer in any JS after a full scroll, no canvas, and
 *      "Inside the purifier" is at most 2.5 screens tall at 390 px with nothing sticky,
 *      at most 3 at 1366 px with a sticky glass that follows the stops, and still
 *      under reduced motion; server HTML of / carries every stop and reading;
 *      server HTML of / carries the Inside cards and the final spec numbers;
 *   2. no page scrolls sideways at 390 or 1366 px, and the compare table
 *      scrolls inside its own box with the model column pinned;
 *   3. /join and /privacy carry the partner copy, the sitemap lists /join, and
 *      the /join form shows its errors, then opens WhatsApp with the application
 *      (window.open and /api/join stubbed, so nothing is sent).
 *
 *   node scripts/verify-site.mjs http://localhost:3100 [screenshot dir]
 * Uses the cached Playwright Chromium; exits 1 on any failure.
 */
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:3100'
const shots = process.argv[3]
const exe = `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe`
const PHONE = { width: 390, height: 844 }
const DESK = { width: 1366, height: 860 }
const failures = []
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failures.push(msg) }

const TWO_CITY = ['Jaipur and Vasai-Virar', 'Jaipur · Vasai-Virar']
const sitemap = await (await fetch(base + '/sitemap.xml')).text()
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)
const broken = []
const twoCity = []
for (const path of paths) {
  const res = await fetch(base + path)
  if (!res.ok) { broken.push(`${path} ${res.status}`); continue }
  const html = await res.text()
  const meta = [...html.matchAll(/<title>([^<]*)<\/title>|<meta name="description" content="([^"]*)"/g)].map(m => m[1] ?? m[2])
  if (meta.some(t => TWO_CITY.some(b => t.includes(b)))) twoCity.push(path)
}
check(paths.length > 0 && broken.length === 0, `sitemap: all ${paths.length} pages load${broken.length ? ` (${broken.join(', ')})` : ''}`)
check(twoCity.length === 0, `meta: no title or description names two cities${twoCity.length ? ` (${twoCity.join(', ')})` : ''}`)
const manifest = await (await fetch(base + '/manifest.webmanifest')).json()
check(!TWO_CITY.some(b => manifest.description.includes(b)), 'manifest: description names no two cities')

check(sitemap.includes('/join</loc>'), 'sitemap: lists /join')
const joinHtml = await (await fetch(base + '/join')).text()
for (const text of ['Work with Bharat Volt', 'Send on WhatsApp', 'We use these details only to contact you about working with us.', 'href="/privacy#applications"']) {
  check(joinHtml.includes(text), `/join: server HTML contains ${text}`)
}
const privacy = await (await fetch(base + '/privacy')).text()
check(privacy.includes('id="applications"'), '/privacy: server HTML has id="applications"')
check(privacy.includes('We share your name, number and address only with the technician or service partner who visits you, and only for that visit.'), '/privacy: details go only to the technician or partner who visits')
check(!privacy.includes('We do not sell or share your details with anyone else'), '/privacy: the old "do not sell or share" line is gone')

check(sitemap.includes('/pricing</loc>'), 'sitemap: lists /pricing')
const PLAN_PAGES = [
  ['/pricing', ['RO Rental Plan', 'RO Annual Service Plan', 'Aerixa Service Plan', 'The same plan prices in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar.', 'id="ro"', 'id="aerixa"', 'Questions about plans', 'How does the RO rental work?'], []],
  ['/', ['RO Rental Plan', 'RO Annual Service Plan'], ['Aerixa Service Plan']],
  ['/ro', ['RO Rental Plan', 'RO Annual Service Plan'], ['Aerixa Service Plan']],
  ['/services', ['Fixed-price plans for RO and Aerixa.', 'href="/pricing"'], ['Start this plan']],
  ['/products/brio', ['See RO pricing', 'href="/pricing#ro"'], []],
  ['/products/aerixa-kagu-chimney', ['Aerixa Service Plan', 'Start this plan'], []],
]
for (const [path, has, hasNot] of PLAN_PAGES) {
  const page = await (await fetch(base + path)).text()
  for (const t of has) check(page.includes(t), `${path}: server HTML contains ${t}`)
  for (const t of hasNot) check(!page.includes(t), `${path}: server HTML has no ${t}`)
}

const browser = await chromium.launch({ executablePath: exe, args: ['--ignore-gpu-blocklist'] })
try {
  const html = await (await fetch(base + '/')).text()
  for (const text of ['Catches the dirt', 'Alkaline and Zinc', '2,500', '12–15', 'Your tap water', 'Clean, tested water', 'TDS 900 ppm (example)', 'TDS 110 ppm, tested', 'Example readings. Your water is different, and your technician tests yours.']) check(html.includes(text), `/: server HTML contains "${text}"`)
  for (const text of ['Started in Jaipur. Growing across India.', 'We tell you before you pay whether a technician can reach you.', 'href="/join"']) check(html.includes(text), `/: server HTML contains ${text}`)
  check(!html.includes('Visit the showroom'), '/: no "Visit the showroom" section')
  // glass layers are meant to sit at opacity 0, so the markup checks skip the glass SVGs
  const inside = html.slice(html.indexOf('id="inside"'), html.indexOf('</section>', html.indexOf('id="inside"'))).replace(/<svg[^>]*data-glass[\s\S]*?<\/svg>/g, '')
  check(!/opacity:\s*0[.,;"]/.test(inside), '/: server HTML shows the Inside chips (no opacity 0)')
  check(!inside.includes('stroke-dasharray="0 1"'), '/: server HTML draws the Inside water line')

  for (const path of ['/', '/ro']) {
    const page = await browser.newPage({ viewport: PHONE })
    let webgl = 0
    page.on('response', async r => {
      if (!r.url().endsWith('.js')) return
      if ((await r.text().catch(() => '')).includes('WebGLRenderer')) webgl++
    })
    await page.goto(base + path, { waitUntil: 'networkidle' })
    const h = await page.evaluate(() => document.body.scrollHeight)
    for (let y = 0; y < h; y += 600) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(60) }
    await page.waitForTimeout(500)
    check(webgl === 0, `${path}: no three.js loaded (${webgl} chunk(s))`)
    const r = await page.evaluate(() => {
      const inside = document.getElementById('inside')
      return {
        canvases: document.querySelectorAll('canvas').length,
        ratio: inside.getBoundingClientRect().height / innerHeight,
        sticky: [...inside.querySelectorAll('*')].some(el => getComputedStyle(el).position === 'sticky'),
      }
    })
    check(r.canvases === 0, `${path}: no canvas (${r.canvases})`)
    check(r.ratio <= 2.5, `${path} @390: #inside is at most 2.5 screens (${r.ratio.toFixed(2)})`)
    check(!r.sticky, `${path}: nothing sticky inside #inside`)
    await page.close()
  }

  {
    // /pricing on desktop: the three plan cards sit in one row, top and bottom level
    const page = await browser.newPage({ viewport: DESK })
    await page.goto(base + '/pricing', { waitUntil: 'networkidle' })
    const cards = await page.evaluate(() => [...document.querySelectorAll('h3')].filter(h => / Plan$/.test(h.textContent)).map(h => { const r = h.closest('li').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)] }))
    const level = cards.length === 3 && cards.every(([t, b]) => Math.abs(t - cards[0][0]) <= 2 && Math.abs(b - cards[0][1]) <= 2)
    check(level, `/pricing @1366: the three plan cards are in one row (${JSON.stringify(cards)})`)
    await page.close()
  }

  for (const path of ['/', '/ro']) {
    const page = await browser.newPage({ viewport: DESK })
    await page.goto(base + path, { waitUntil: 'networkidle' })
    const d = await page.evaluate(() => {
      const inside = document.getElementById('inside')
      return { ratio: inside.getBoundingClientRect().height / innerHeight, sticky: [...inside.querySelectorAll('*')].some(el => getComputedStyle(el).position === 'sticky') }
    })
    check(d.ratio <= 3, `${path} @1366: #inside is at most 3 screens (${d.ratio.toFixed(2)})`)
    check(d.sticky, `${path} @1366: the glass column is sticky`)
    const stop = page.locator('[data-stop="2"]')
    if (await stop.count()) {
      // dev hydrates the home page after networkidle; the glass can only follow once React is attached
      await page.waitForFunction(() => Object.keys(document.querySelector('[data-stop="2"]')).some(k => k.startsWith('__react')), null, { timeout: 15000 }).catch(() => {})
      await stop.evaluate(el => el.scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(900)
    }
    const state = await page.evaluate(() => document.querySelector('[data-glass="lg"]')?.getAttribute('data-state'))
    check(state === '2', `${path} @1366: stop 02 in the middle sets the glass to state 2 (${state})`)
    await page.close()
  }

  {
    // /api/join refuses junk and sends no email; a made-up client address per case keeps the limiter out of the way
    const ipBase = `198.51.${Date.now() % 250}.`
    const post = (body, ip) => fetch(base + '/api/join', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': ipBase + ip }, body })
    check((await post('not json', 1)).status === 400, '/api/join: non-JSON gets 400')
    const big = await post(JSON.stringify({ message: 'क'.repeat(1400) }), 2)
    check(big.status === 413, `/api/join: a body over 4,000 bytes gets 413 (${big.status})`)
    const bad = await post(JSON.stringify({ name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Astronaut', skills: ['Flying'] }), 3)
    check(bad.status === 422, `/api/join: a made-up role or skill gets 422 (${bad.status})`)
    const pot = await post(JSON.stringify({ website: 'http://spam.example', role: 'Astronaut' }), 4)
    check(pot.status === 200 && (await pot.json()).ok === true, `/api/join: a filled honeypot gets a fake success (${pot.status})`)
    let last = 0
    for (let k = 0; k < 6; k++) last = (await post('not json', 5)).status
    check(last === 429, `/api/join: a sixth quick try from one address gets 429 (${last})`)
  }

  {
    // without JavaScript the Home link to /pricing must still be visible (not inside a Reveal at opacity 0)
    const ctx = await browser.newContext({ viewport: DESK, javaScriptEnabled: false })
    const page = await ctx.newPage()
    await page.goto(base + '/', { waitUntil: 'load' })
    const op = await page.locator('a[href="/pricing"]', { hasText: 'All pricing' }).evaluate(el => { let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o })
    check(op > 0.99, `/ without JS: "All pricing" is visible (opacity ${op})`)
    // page headlines are visible before JS too
    for (const path of ['/join', '/pricing']) {
      await page.goto(base + path, { waitUntil: 'load' })
      const h = await page.locator('h1').first().evaluate(el => { let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o })
      check(h > 0.99, `${path} without JS: the h1 is visible (opacity ${h})`)
    }
    await ctx.close()
  }

  for (const vp of [PHONE, DESK]) {
    const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    await page.goto(base + '/', { waitUntil: 'networkidle' })
    const h = await page.evaluate(() => document.body.scrollHeight)
    for (let y = 0; y < h; y += 500) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(60) }
    await page.evaluate(() => document.getElementById('inside').scrollIntoView())
    await page.waitForTimeout(700)
    const running = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && a.effect?.target && document.getElementById('inside').contains(a.effect.target)).length)
    check(running === 0, `/ @${vp.width} reduced motion: nothing animates in #inside (${running} running)`)
    await ctx.close()
  }

  {
    const page = await browser.newPage({ viewport: PHONE })
    await page.goto(base + '/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.getElementById('inside').scrollIntoView())
    await page.waitForTimeout(400)
    const lift = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && a.effect?.target?.classList?.contains('journey-lift')).length)
    check(lift > 0, `/ @390: the phone glasses lift with the scroll (${lift} running)`)
    await page.close()
  }

  for (const path of ['/', '/ro', '/products/brio', '/products/aqua-veda', '/services', '/join', '/pricing']) {
    for (const vp of [PHONE, DESK]) {
      const page = await browser.newPage({ viewport: vp })
      await page.goto(base + path, { waitUntil: 'networkidle' })
      const h = await page.evaluate(() => document.body.scrollHeight)
      for (let y = 0; y < h; y += 600) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(60) }
      const r = await page.evaluate(() => {
        const box = document.querySelector('[data-compare]')
        const th = box?.querySelector('th')
        return {
          over: document.documentElement.scrollWidth - innerWidth,
          table: box ? { scrolls: box.scrollWidth > box.clientWidth, sticky: getComputedStyle(th).position } : null,
        }
      })
      check(r.over <= 0, `${path} @${vp.width}: no sideways page scroll (${r.over}px)`)
      if (r.table && vp === PHONE) {
        check(r.table.scrolls, `${path} @390: compare table scrolls inside its box`)
        check(r.table.sticky === 'sticky', `${path} @390: model column is sticky`)
      }
      if (shots) await page.screenshot({ path: `${shots}/${path.replace(/\//g, '_') || '_'}-${vp.width}.png`, fullPage: true })
      await page.close()
    }
  }

  {
    const page = await browser.newPage({ viewport: PHONE })
    await page.addInitScript(() => { window.open = u => { window.__opened = String(u); return null } })
    const posts = []
    await page.route('**/api/join', r => { posts.push(r.request().postDataJSON()); return r.fulfill({ json: { ok: true } }) })
    await page.goto(base + '/join', { waitUntil: 'networkidle' })
    const send = page.getByRole('button', { name: 'Send on WhatsApp', exact: true })
    const opened = () => page.evaluate(() => window.__opened)
    check(await send.count() === 1, '/join @390: the form has its Send on WhatsApp button')
    if (await send.count() === 1) {
      await send.click()
      await page.getByText('Choose what you do').waitFor({ timeout: 3000 }).catch(() => {})
      const text = await page.locator('main').innerText()
      for (const t of ['Enter your name', 'Enter a 10-digit mobile number', 'Enter your city', 'Choose what you do']) {
        check(text.includes(t), `/join @390: an empty submit shows "${t}"`)
      }
      check(await opened() === undefined && posts.length === 0, '/join @390: an empty submit opens and posts nothing')
      check(await page.evaluate(() => document.activeElement?.getAttribute('name')) === 'name', '/join @390: an empty submit focuses Name')
      check(await page.evaluate(() => { const el = document.querySelector('input[name="role"]')?.closest('fieldset'); const ids = el?.getAttribute('aria-describedby')?.split(' ') ?? []; return ids.some(id => document.getElementById(id)?.textContent?.includes('Choose what you do')) }), '/join @390: the role error is tied to its group (aria-describedby)')

      await page.getByLabel('Name', { exact: true }).fill('Ravi')
      await page.getByLabel('WhatsApp number', { exact: true }).fill('98290 12345')
      await page.getByLabel('City', { exact: true }).fill('Pune')
      await page.getByRole('radio', { name: 'Freelancer', exact: true }).check()
      await send.click()
      const done = 'WhatsApp opened in a new tab with your application. Press send there and we will call you.'
      await page.getByText(done).waitFor({ timeout: 3000 }).catch(() => {})
      const want = 'https://wa.me/919649455856?text=' + encodeURIComponent('Hi Bharat Volt, I would like to work with you.\nName: Ravi\nCity: Pune\nI am a: Freelancer')
      const got = await opened()
      check(got === want, `/join @390: opens WhatsApp with the application${got === want ? '' : ` (got ${got})`}`)
      check(posts.length === 1 && posts[0]?.name === 'Ravi' && posts[0]?.role === 'Freelancer', `/join @390: posts the application to /api/join (${posts.length})`)
      check((await page.locator('main').innerText()).includes(done), '/join @390: shows the after-sending text')
      const onDone = await page.evaluate(t => { const a = document.activeElement; return !!a && a !== document.body && a.textContent.includes(t) }, done)
      check(onDone, '/join @390: focus moves to the after-sending text')
    }
    await page.close()
  }

  {
    const page = await browser.newPage({ viewport: PHONE })
    await page.addInitScript(() => { window.open = u => { window.__opened = String(u); return null } })
    await page.goto(base + '/', { waitUntil: 'networkidle' })
    const ask = page.getByRole('button', { name: 'Check on WhatsApp', exact: true })
    check(await ask.count() === 1, '/ @390: the city check has its Check on WhatsApp button')
    if (await ask.count() === 1) {
      await ask.click()
      await page.getByText('Enter your city').waitFor({ timeout: 3000 }).catch(() => {})
      check(await page.evaluate(() => window.__opened) === undefined, '/ @390: an empty city check opens nothing')
      check((await page.locator('#where-we-work').innerText()).includes('Enter your city'), '/ @390: an empty city check shows "Enter your city"')
      check(await page.evaluate(() => document.activeElement?.closest('#where-we-work') !== null && document.activeElement?.tagName === 'INPUT'), '/ @390: an empty city check focuses the field')
      check(await page.evaluate(() => { const el = document.querySelector('#where-we-work input'); const ids = el?.getAttribute('aria-describedby')?.split(' ') ?? []; return ids.some(id => document.getElementById(id)?.textContent?.includes('Enter your city')) }), '/ @390: the city error is tied to the field (aria-describedby)')
      await page.getByLabel('Your city', { exact: true }).fill('Pune')
      await ask.click()
      const want = 'https://wa.me/919649455856?text=Hi%20Bharat%20Volt%2C%20do%20you%20fit%20and%20service%20RO%20purifiers%20in%20Pune%3F'
      const got = await page.evaluate(() => window.__opened)
      check(got === want, `/ @390: the city check opens WhatsApp asking about Pune${got === want ? '' : ` (got ${got})`}`)
    }
    await page.close()
  }

  // Header: no overflow at any width; from 1024 px no top-bar link or the phone number wraps
  for (const width of [768, 1024, 1100, 1180, 1279, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } })
    await page.goto(base + '/', { waitUntil: 'networkidle' })
    const r = await page.evaluate(async () => {
      await document.fonts.ready
      const bar = document.querySelector('header > div')
      const lines = el => {
        const tops = []
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          if (!n.textContent.trim()) continue
          const range = document.createRange()
          range.selectNodeContents(n)
          for (const rect of range.getClientRects()) if (!tops.some(t => Math.abs(t - rect.top) <= 4)) tops.push(rect.top)
        }
        return tops.length
      }
      const visible = el => el.getClientRects().length > 0
      const els = [...document.querySelectorAll('nav[aria-label="Main"] a'), ...document.querySelectorAll('header a[href^="tel:"]')].filter(visible)
      return { over: bar.scrollWidth - bar.clientWidth, wrapped: els.filter(el => lines(el) !== 1).map(el => el.textContent.trim()), count: els.length }
    })
    check(r.over <= 0, `header @${width}: no overflow (${r.over}px)`)
    if (width > 768) check(r.count > 0 && r.wrapped.length === 0, `header @${width}: no link or phone number wraps (${r.count} checked${r.wrapped.length ? `; wrapped: ${r.wrapped.join(', ')}` : ''})`)
    await page.close()
  }
} finally {
  await browser.close()
}
console.log(failures.length ? `\n${failures.length} failure(s)` : '\nall checks passed')
process.exit(failures.length ? 1 : 0)
