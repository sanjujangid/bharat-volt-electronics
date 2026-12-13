/**
 * Cuts the RO units out of the dealer posters in assets/ro-posters/.
 * Crops each poster (scripts/cutouts.json), removes the background in headless
 * Chromium with @imgly/background-removal (WASM, so no native binary runs here),
 * then trims, paints over any claim badges (patch: [left, top, width, height]
 * rects in output pixels) and writes public/products/ro/<out>.webp.
 *
 * Job options besides src, out and crop: "shape" (an SVG path in crop
 * coordinates, for units the model cannot see), "maskFrom" (reuse another
 * job's mask), "alpha": "source" (keep the source image's own transparency
 * and skip background removal, for the makers' transparent PNGs) and "patch".
 *
 * Supply chain: the background-removal library is fetched from esm.sh at run
 * time, version-pinned but without an integrity hash (esm.sh resolves its
 * dependencies when fetched). It runs only on this machine, inside a sandboxed
 * page, and its output is re-encoded by sharp; nothing from it ships.
 *
 *   npm run cutouts            all entries
 *   npm run cutouts brio-black-copper,atlas-black   some entries (maskFrom sources must be listed first)
 */
import { createServer } from 'node:http'
import { readFileSync, mkdirSync } from 'node:fs'
import sharp from 'sharp'
import { chromium } from 'playwright-core'
import { patchRows } from './patch.mjs'

const IMGLY = 'https://esm.sh/@imgly/background-removal@1.7.0'
const exe = `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe`
const only = process.argv[2]?.split(',')
const jobs = JSON.parse(readFileSync('scripts/cutouts.json', 'utf8')).filter(j => !only || only.includes(j.out))
if (!jobs.length) throw new Error(`no cutout named ${only}`)
mkdirSync('public/products/ro', { recursive: true })

/**
 * The model keeps a veil and thin strands of the poster backdrop (swirls,
 * splashes) touching the unit. Firm up weak alpha, cut strands thinner than
 * 2*R px with a morphological opening, and keep blobs at least a tenth the
 * size of the biggest (so a unit split by a bright band keeps both halves).
 */
const R = 6
async function cleanAlpha(modelPng) {
  const { data, info } = await sharp(modelPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const a = new Uint8Array(w * h)
  for (let i = 0; i < a.length; i++) a[i] = Math.max(0, Math.min(255, Math.round((data[i * 4 + 3] - 110) * 2.2)))
  const keep = bigBlobs(dilate(erode(a.map(v => (v > 127 ? 1 : 0)), w, h), w, h), w, h)
  return a.map((v, i) => (keep[i] ? v : 0))
}
/** Alpha from an SVG path in crop coordinates, for units the model cannot see (clear or white-on-light bodies) */
async function shapeAlpha(d, w, h) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${d}" fill="#fff"/></svg>`
  const { data } = await sharp(Buffer.from(svg)).extractChannel(0).raw().toBuffer({ resolveWithObject: true })
  return new Uint8Array(data)
}
/** Separable square min (erode) / max (dilate) of radius R */
function morph(m, w, h, pick) {
  const tmp = new Uint8Array(m.length), out = new Uint8Array(m.length)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = pick === 'min' ? 1 : 0
    for (let k = -R; k <= R; k++) { const xx = Math.min(w - 1, Math.max(0, x + k)); v = pick === 'min' ? v & m[y * w + xx] : v | m[y * w + xx] }
    tmp[y * w + x] = v
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = pick === 'min' ? 1 : 0
    for (let k = -R; k <= R; k++) { const yy = Math.min(h - 1, Math.max(0, y + k)); v = pick === 'min' ? v & tmp[yy * w + x] : v | tmp[yy * w + x] }
    out[y * w + x] = v
  }
  return out
}
const erode = (m, w, h) => morph(m, w, h, 'min')
const dilate = (m, w, h) => morph(m, w, h, 'max')
function bigBlobs(m, w, h) {
  const label = new Int32Array(m.length), sizes = [0]
  for (let s = 0; s < m.length; s++) {
    if (!m[s] || label[s]) continue
    const id = sizes.length, stack = [s]
    label[s] = id
    let n = 0
    while (stack.length) {
      const i = stack.pop(); n++
      const x = i % w, y = (i / w) | 0
      for (const j of [x > 0 && i - 1, x < w - 1 && i + 1, y > 0 && i - w, y < h - 1 && i + w]) {
        if (j !== false && m[j] && !label[j]) { label[j] = id; stack.push(j) }
      }
    }
    sizes.push(n)
  }
  const min = Math.max(...sizes) / 10
  return label.map(l => (l && sizes[l] >= min ? 1 : 0))
}

/** Background removal in the page; returns the model's PNG as base64 */
function removeBg(page, png) {
  return page.evaluate(async ({ b64, url }) => {
    const { removeBackground } = await import(url)
    const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob()
    const res = await removeBackground(blob, { model: 'isnet', output: { format: 'image/png' } })
    const bytes = new Uint8Array(await res.arrayBuffer())
    let s = ''
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
    return btoa(s)
  }, { b64: png.toString('base64'), url: IMGLY })
}

const server = createServer((_, res) => { res.setHeader('content-type', 'text/html'); res.end('<!doctype html><title>cutout</title>') })
await new Promise(r => server.listen(0, '127.0.0.1', r))
const browser = await chromium.launch({ executablePath: exe })
try {
  const page = await browser.newPage()
  await page.goto(`http://127.0.0.1:${server.address().port}/`)
  const masks = {}
  for (const j of jobs) {
    const [left, top, width, height] = j.crop
    const crop = sharp(`assets/ro-posters/${j.src}`).extract({ left, top, width, height })
    const { data, info } = await crop.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    let alpha
    if (j.alpha === 'source') alpha = Uint8Array.from({ length: width * height }, (_, i) => data[i * 4 + 3])
    else if (j.shape) alpha = await shapeAlpha(j.shape, width, height)
    else if (j.maskFrom) alpha = masks[j.maskFrom] ?? (() => { throw new Error(`${j.out}: run ${j.maskFrom} first`) })()
    else alpha = await cleanAlpha(Buffer.from(await removeBg(page, await crop.clone().png().toBuffer()), 'base64'))
    masks[j.out] = alpha
    for (let i = 0; i < alpha.length; i++) data[i * 4 + 3] = alpha[i]
    const file = `public/products/ro/${j.out}.webp`
    const sized = await sharp(data, { raw: info })
      .trim({ threshold: 1 })
      .resize({ height: 1000, withoutEnlargement: true })
      .raw()
      .toBuffer({ resolveWithObject: true })
    for (const r of j.patch ?? []) patchRows(sized.data, sized.info.width, sized.info.height, r)
    const out = await sharp(sized.data, { raw: sized.info })
      .webp({ quality: 86, alphaQuality: 90 })
      .toFile(file)
    console.log(`${file} ${out.width}x${out.height} ${Math.round(out.size / 1024)} KB`)
  }
} finally {
  await browser.close()
  server.close()
}
