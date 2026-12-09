import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { brandLine, categories, getProduct, products, productsIn } from './products.ts'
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

test('own-label RO machines carry the BharatVolt label and an Aquaneer model name', () => {
  const own = productsIn('ro').filter(p => p.brand === 'BharatVolt')
  assert.equal(own.length, 3)
  for (const p of own) {
    assert.equal(p.visual.kind, 'ro')
    if (p.visual.kind === 'ro') assert.match(p.visual.model, /^Aquaneer/)
  }
})

test('Aqua Royal Blue cabinet: one model in white, black and blue, 3D only', () => {
  const rb = productsIn('ro').filter(p => p.brand === 'Aqua Royal Blue')
  assert.equal(rb.length, 1)
  const p = rb[0]
  assert.equal(p.image, undefined)
  assert.deepEqual(p.finishes?.map(f => f.label), ['White', 'Black', 'Blue'])
  assert.deepEqual(p.finishes?.map(f => f.visual), [
    { kind: 'cabinet', finish: 'white' }, { kind: 'cabinet', finish: 'black' }, { kind: 'cabinet', finish: 'blue' },
  ])
  assert.deepEqual(p.visual, p.finishes?.[0].visual)
  assert.ok(productsIn('ro').every(x => x.brand === 'BharatVolt' || x.brand === 'Aqua Royal Blue'))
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

test('every brand has its own eyebrow and meta line; partner brands never read as BharatVolt', () => {
  for (const p of products) {
    const line = brandLine[p.brand]
    assert.ok(line?.eyebrow && line.meta, p.brand)
    if (p.brand !== 'BharatVolt') assert.doesNotMatch(line.eyebrow + line.meta, /BharatVolt/)
  }
})
