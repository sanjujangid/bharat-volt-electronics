import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { brandMeta, cardEyebrow, categories, getProduct, productEyebrow, products, productsIn, RO_COMMON_SPECS } from './products.ts'
import { buildWhatsAppMessage } from '../lib/enquiry/enquiry.ts'
import { site } from '../config/site.ts'
import { NAV } from '../config/nav.ts'
import { defaultImage } from './stock.ts'

test('slugs are unique', () => {
  assert.equal(new Set(products.map(p => p.slug)).size, products.length)
})

test('brand lines claim no territory', () => {
  assert.deepEqual(brandMeta, { Aerixa: 'Authorised Aerixa dealer.', RO: 'Sold, fitted, rented and serviced by Bharat Volt.' })
})

test('every category has at least one product', () => {
  for (const c of categories) assert.ok(productsIn(c.slug).length > 0, c.slug)
})

test('every image exists under public/', () => {
  for (const p of products) if (p.image) assert.ok(existsSync(`public${p.image}`), p.image)
})

test('every Aerixa product has a photo', () => {
  for (const p of products) if (p.brand === 'Aerixa') assert.ok(p.image, p.slug)
})

test('no product has price or mrp', () => {
  for (const p of products) {
    assert.ok(!('price' in p), p.slug)
    assert.ok(!('mrp' in p), p.slug)
  }
})

test('old slug aerixa-ss-trio is gone', () => {
  assert.equal(getProduct('aerixa-ss-trio'), undefined)
})

test('catalog counts match aerixa.in', () => {
  assert.equal(productsIn('chimneys').length, 10)
  assert.equal(productsIn('hobs').length, 2)
  assert.equal(productsIn('geysers').length, 6)
})

test('RO range is exactly the 7 real models', () => {
  assert.deepEqual(productsIn('ro').map(p => p.slug),
    ['aqua-grand-plus', 'aqua-veda', 'aquatica', 'ai-qua', 'multipro', 'brio', 'atlas'])
  assert.ok(productsIn('ro').every(p => p.brand === 'RO'))
})

test('every RO model has a series, features and a default colour with a photo', () => {
  for (const p of productsIn('ro')) {
    assert.ok(p.series && p.features?.length, p.slug)
    assert.equal(p.image, defaultImage(p.colours!), p.slug)
  }
})

test('every product carries a stock state', () => {
  for (const p of products) assert.ok(p.stock === 'in-stock' || p.stock === 'out-of-stock', p.slug)
})

test('every colour image exists under public/', () => {
  for (const p of products) for (const c of p.colours ?? []) if (c.image) assert.ok(existsSync(`public${c.image}`), c.image)
})

test('common specs carry warranty and TDS limit', () => {
  const m = Object.fromEntries(RO_COMMON_SPECS.map(s => [s.label, s.value]))
  assert.equal(m['Warranty'], '1 year comprehensive')
  assert.equal(m['Max input TDS'], 'Up to 2,500 ppm')
  assert.equal(RO_COMMON_SPECS.length, 12)
})

test('RO eyebrow shows the series', () => {
  assert.equal(productEyebrow(getProduct('brio')!), 'Nexus Series · sold, fitted and serviced by Bharat Volt')
  assert.equal(productEyebrow(getProduct('aerixa-kagu-chimney')!), 'Aerixa · authorised dealer')
})

test('buildWhatsAppMessage for a catalog product has no ₹ or undefined', () => {
  for (const p of products) {
    const m = buildWhatsAppMessage({ name: 'Ravi', phone: '', product: p.name })
    assert.ok(!m.includes('₹') && !m.includes('undefined'), m)
  }
})

test('phone and WhatsApp use the shop number', () => {
  assert.equal(site.whatsapp, '919649455856')
  assert.equal(site.phone, '+91 96494 55856')
})

test('nav names the RO page "RO purifiers"', () => {
  assert.ok(NAV.some(n => n.name === 'RO purifiers' && n.href === '/ro'))
})

test('every brand has a meta line', () => {
  for (const p of products) assert.ok(brandMeta[p.brand], p.brand)
})

test('card eyebrow shows the series for RO and the brand for Aerixa', () => {
  assert.equal(cardEyebrow(getProduct('atlas')!), getProduct('atlas')!.series)
  assert.notEqual(cardEyebrow(getProduct('atlas')!), 'RO')
  const aerixa = products.find(p => p.brand === 'Aerixa')!
  assert.equal(cardEyebrow(aerixa), 'Aerixa')
})
