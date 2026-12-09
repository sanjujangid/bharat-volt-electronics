import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { categories, getProduct, products, productsIn } from './products.ts'
import { buildWhatsAppMessage } from '../lib/enquiry/enquiry.ts'
import { site } from '../config/site.ts'
import { NAV } from '../config/nav.ts'

test('slugs are unique', () => {
  assert.equal(new Set(products.map(p => p.slug)).size, products.length)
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

test('RO machines carry the BharatVolt label and an Aquaneer model name', () => {
  const ro = productsIn('ro')
  assert.ok(ro.length >= 3)
  for (const p of ro) {
    assert.equal(p.brand, 'BharatVolt')
    assert.equal(p.visual.kind, 'ro')
    if (p.visual.kind === 'ro') assert.match(p.visual.model, /^Aquaneer/)
  }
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

test('nav has RO service', () => {
  assert.ok(NAV.some(n => n.href === '/ro'))
})
