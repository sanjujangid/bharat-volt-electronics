import { test } from 'node:test'
import assert from 'node:assert/strict'
import { missingColourImages } from './stock-files.ts'

test('a real colour without its image file is reported with the slug, colour and path', () => {
  const list = [{ slug: 'brio', colours: [{ label: 'Black & Copper', image: '/products/ro/brio-black-copper.webp' }] }]
  assert.deepEqual(missingColourImages(list, () => false), ['stock.json: brio "Black & Copper" is "real" but public/products/ro/brio-black-copper.webp is missing'])
  assert.deepEqual(missingColourImages(list, () => true), [])
})

test('colours without a photo and products without colours are skipped', () => {
  const seen: string[] = []
  const list = [{ slug: 'aqua-veda', colours: [{ label: 'Blue' }] }, { slug: 'aerixa-air-fryer' }]
  assert.deepEqual(missingColourImages(list, f => { seen.push(f); return false }), [])
  assert.deepEqual(seen, [])
})
