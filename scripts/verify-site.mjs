/**
 * Checks a running production build of the site:
 *   0. no page in the sitemap, nor the manifest, has a title or description
 *      that frames the business as two cities (fetch only, before the browser);
 *   1. no 3D: no WebGLRenderer in any JS after a full scroll, no canvas, and
 *      "Inside the purifier" is at most two screens tall with nothing sticky inside;
 *      server HTML of / carries the Inside cards and the final spec numbers;
 *   2. no page scrolls sideways at 390 or 1366 px, and the compare table
 *      scrolls inside its own box with the model column pinned.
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

const browser = await chromium.launch({ executablePath: exe, args: ['--ignore-gpu-blocklist'] })
try {
  const html = await (await fetch(base + '/')).text()
  for (const text of ['Catches the dirt', 'Alkaline and Zinc', '2,500', '12–15']) check(html.includes(text), `/: server HTML contains "${text}"`)
  const inside = html.slice(html.indexOf('id="inside"'), html.indexOf('</section>', html.indexOf('id="inside"')))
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
    check(r.ratio <= 2, `${path} @390: #inside is at most 2 screens (${r.ratio.toFixed(2)})`)
    check(!r.sticky, `${path}: nothing sticky inside #inside`)
    await page.close()
  }

  for (const path of ['/', '/ro', '/products/brio', '/products/aqua-veda', '/services']) {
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
} finally {
  await browser.close()
}
console.log(failures.length ? `\n${failures.length} failure(s)` : '\nall checks passed')
process.exit(failures.length ? 1 : 0)
