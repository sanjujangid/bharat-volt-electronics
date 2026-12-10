/**
 * Checks a running production build of the site:
 *   1. three.js (WebGLRenderer) is not in the JS a page loads up front, only
 *      after scrolling to "Inside the purifier", and then exactly one canvas;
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

const browser = await chromium.launch({ executablePath: exe, args: ['--ignore-gpu-blocklist'] })
try {
  for (const path of ['/', '/ro']) {
    const page = await browser.newPage({ viewport: PHONE })
    let scrolled = false
    let early = 0
    let late = 0
    page.on('response', async r => {
      if (!r.url().endsWith('.js')) return
      const body = await r.text().catch(() => '')
      if (!body.includes('WebGLRenderer')) return
      if (scrolled) late++
      else early++
    })
    await page.goto(base + path, { waitUntil: 'networkidle' })
    check(early === 0, `${path}: no three.js before scrolling (${early} chunk(s))`)
    scrolled = true
    const top = await page.evaluate(() => document.getElementById('inside').getBoundingClientRect().top + scrollY)
    await page.evaluate(y => scrollTo(0, y), top + 200)
    await page.waitForFunction(() => document.querySelectorAll('canvas').length > 0, null, { timeout: 20000 }).catch(() => {})
    await page.waitForTimeout(1000)
    check(late > 0, `${path}: three.js arrives after scrolling to #inside`)
    const canvases = await page.evaluate(() => document.querySelectorAll('canvas').length)
    check(canvases === 1, `${path}: exactly one canvas (${canvases})`)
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
