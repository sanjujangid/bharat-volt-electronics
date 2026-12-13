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
