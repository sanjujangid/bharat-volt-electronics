import { test } from 'node:test'
import assert from 'node:assert/strict'
import { defaultColourIndex, enquiryLabel, heroModels, rotateHero, knowMoreMessage, otherColours, planEnquiryLabel, specStats, stockNotice, switchableColours } from './ro.ts'
import { getProduct, productsIn, type Colour, type Product } from '../content/products.ts'
import { colourImage, SWATCHES } from '../content/stock.ts'
import { PLANS } from '../content/plans.ts'

// Fixtures, not live stock: the owner edits stock.json, and a legitimate edit must not fail these tests
const c = (label: string, status: Colour['status'] = 'in-stock', photo = true): Colour =>
  ({ label, swatch: SWATCHES[label], status, ...(photo ? { image: colourImage('atlas', label) } : {}) })
const model = (colours: Colour[], stock: Product['stock'] = 'in-stock'): Product => ({ ...getProduct('atlas')!, colours, stock })

test('photo-less colours are not switchable', () => {
  const p = model([c('Grey Black'), c('Black', 'in-stock', false), c('Blue', 'in-stock', false)])
  assert.deepEqual(switchableColours(p).map(x => x.label), ['Grey Black'])
  assert.deepEqual(otherColours(p), ['Black', 'Blue'])
  const two = model([c('Black'), c('White')])
  assert.deepEqual(switchableColours(two).map(x => x.label), ['Black', 'White'])
  assert.deepEqual(otherColours(two), [])
})

test('a colour without a photo that is out of stock says so in "Also in"', () => {
  const p = model([c('Grey Black'), c('Black', 'out-of-stock', false), c('Blue', 'in-stock', false)])
  assert.deepEqual(otherColours(p), ['Black (out of stock)', 'Blue'])
})

test('the hero shows each model on its default colour photo', () => {
  assert.deepEqual(heroModels().map(m => m.name), ['Aquatica', 'Atlas', 'Brio'])
  for (const m of heroModels()) assert.equal(m.image, getProduct(m.slug)!.image, m.slug)
})

test('the picked hero model comes to the front and the old front takes its place', () => {
  assert.deepEqual(rotateHero(['a', 'b', 'c'], 'a'), ['c', 'b', 'a'])
  assert.deepEqual(rotateHero(['a', 'b', 'c'], 'b'), ['a', 'c', 'b'])
  assert.deepEqual(rotateHero(['a', 'b', 'c'], 'c'), ['a', 'b', 'c'])
  assert.deepEqual(rotateHero(['a', 'b', 'c'], 'x'), ['a', 'b', 'c'])
})

test('an Aerixa product has no colours to switch', () => {
  assert.deepEqual(switchableColours(getProduct('aerixa-kagu-chimney')!), [])
})

test('enquiry label names the colour only when there is a choice', () => {
  const one = model([c('Black')]), two = model([c('Black'), c('White')])
  assert.equal(enquiryLabel(one, one.colours![0]), 'Atlas')
  assert.equal(enquiryLabel(two, two.colours![1]), 'Atlas (White)')
  assert.equal(enquiryLabel(two), 'Atlas')
})

test('plan enquiry label carries price and period', () => {
  assert.equal(planEnquiryLabel(PLANS[1]), 'RO Annual Service Plan (₹2,999/year)')
  assert.equal(planEnquiryLabel(PLANS[0]), 'RO Rental Plan (₹499/month)')
})

test('spec band stats match the owner specs, hero first', () => {
  assert.deepEqual(specStats(), [
    { value: '7–9', unit: 'stages', label: 'Purification stages' },
    { value: '12–15', unit: 'L/hr', label: 'Purification rate' },
    { value: '2,500', unit: 'ppm', label: 'Max input TDS' },
    { value: '10–15', unit: 'L', label: 'Storage tank' },
    { value: '24–36', unit: 'W', label: 'Power use' },
    { value: '1', unit: 'year', label: 'Comprehensive warranty' },
  ])
})

test('know-more message carries the chosen colour', () => {
  const two = model([c('Black'), c('White')])
  assert.equal(knowMoreMessage(two, two.colours![1]), 'Hi Bharat Volt, I would like to know the price and details of the Atlas (White).')
  assert.equal(knowMoreMessage(model([c('Black')])), 'Hi Bharat Volt, I would like to know the price and details of the Atlas.')
})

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
