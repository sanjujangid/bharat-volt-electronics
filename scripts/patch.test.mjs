import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { patchRows } from './patch.mjs'

test('patchRows fills a rect by blending each row between the pixels either side', () => {
  // 5x1 RGBA: 0 | badge 255 255 255 | 40
  const px = [0, 255, 255, 255, 40].flatMap(v => [v, v, v, 255])
  const data = Uint8Array.from(px)
  patchRows(data, 5, 1, [1, 0, 3, 1])
  assert.deepEqual([...data].filter((_, i) => i % 4 === 0), [0, 10, 20, 30, 40])
})

test('shipped photos have every claim badge painted over', async () => {
  const jobs = JSON.parse(readFileSync('scripts/cutouts.json', 'utf8')).filter(j => j.patch)
  assert.ok(jobs.length >= 2, 'brio-black-copper and multipro-black carry patches')
  for (const j of jobs) {
    const { data, info } = await sharp(`public/products/ro/${j.out}.webp`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    for (const r of j.patch) {
      const expected = Uint8Array.from(data)
      patchRows(expected, info.width, info.height, r)
      let worst = 0
      for (let i = 0; i < data.length; i++) worst = Math.max(worst, Math.abs(data[i] - expected[i]))
      // lossy webp re-encode moves pixels a little; an unpatched badge differs by 200+
      assert.ok(worst <= 20, `${j.out} rect ${r} still differs by ${worst}`)
    }
  }
})
