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
