import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import manifest from '../src/app/manifest.ts'

const root = new URL('../', import.meta.url)
const file = p => fileURLToPath(new URL(p, root))

const ICONS = [
  ['public/icons/icon-192.png', 192],
  ['public/icons/icon-512.png', 512],
  ['public/icons/icon-maskable-512.png', 512],
  ['src/app/apple-icon.png', 180],
]

test('every icon has its stated size', async () => {
  for (const [p, size] of ICONS) {
    const m = await sharp(file(p)).metadata()
    assert.equal(m.width, size, p)
    assert.equal(m.height, size, p)
  }
})

test('the iOS and maskable icons are fully opaque', async () => {
  for (const p of ['src/app/apple-icon.png', 'public/icons/icon-maskable-512.png']) {
    const s = await sharp(file(p)).stats()
    assert.ok(s.channels.length < 4 || s.channels[3].min === 255, p)
  }
})

test('the maskable bolt sits inside the central safe zone (radius 40%)', async () => {
  const { data, info } = await sharp(file('public/icons/icon-maskable-512.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const bg = [data[0], data[1], data[2]]
  const c = info.width / 2, r = 0.4 * info.width
  let outside = 0
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 3
      const diff = Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2])
      if (diff > 24 && Math.hypot(x + 0.5 - c, y + 0.5 - c) > r) outside++
    }
  }
  assert.equal(outside, 0)
})

test('the manifest lists the PNG icons with their purposes', () => {
  const icons = manifest().icons
  assert.deepEqual(icons.find(i => i.src === '/icons/icon-192.png'), { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' })
  assert.deepEqual(icons.find(i => i.src === '/icons/icon-512.png'), { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' })
  assert.deepEqual(icons.find(i => i.src === '/icons/icon-maskable-512.png'), { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' })
})
