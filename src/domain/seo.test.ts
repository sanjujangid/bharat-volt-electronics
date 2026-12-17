/* eslint-disable @typescript-eslint/no-explicit-any -- reads nested JSON-LD in assertions */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { amount, businessJsonLd, rentalJsonLd, breadcrumbJsonLd, faqJsonLd, productJsonLd } from './seo.ts'
import { getProduct, products } from '../content/products.ts'

const URL = 'https://example.in'

test('amount keeps the digits of a rupee price', () => {
  assert.equal(amount('₹1,999'), '1999')
  assert.equal(amount('₹399'), '399')
})

test('the business graph names both stores with address, phone, hours and the cities served', () => {
  const g = businessJsonLd(URL)['@graph'] as Record<string, any>[]
  const [org, ...stores] = g
  assert.equal(org['@type'], 'Organization')
  assert.equal(org['@id'], `${URL}/#org`)
  assert.equal(stores.length, 2)
  assert.deepEqual(stores.map(s => s.address.addressLocality), ['Jaipur', 'Vasai Virar, Palghar'])
  for (const s of stores) {
    assert.equal(s.telephone, '+91 96494 55856')
    assert.equal(s.parentOrganization['@id'], `${URL}/#org`)
    assert.equal(s.address.addressCountry, 'IN')
    assert.ok(s.openingHoursSpecification.length >= 2)
  }
  assert.deepEqual(org.areaServed.map((c: any) => c.name), ['Jaipur', 'Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar'])
  assert.equal(org.sameAs, undefined, 'no profile links until there are real ones')
})

test('the rental service offers both prices in rupees a month', () => {
  const s = rentalJsonLd(URL) as Record<string, any>
  assert.equal(s['@type'], 'Service')
  assert.deepEqual(s.offers.map((o: any) => [o.price, o.priceCurrency, o.priceSpecification.unitCode]), [['499', 'INR', 'MON'], ['399', 'INR', 'MON']])
  assert.match(s.offers[1].description, /12-month/)
  for (const o of s.offers) assert.equal(o.priceSpecification.valueAddedTaxIncluded, true)
})

test('the rental service narrows to one city when given', () => {
  const s = rentalJsonLd(URL, 'Thane') as Record<string, any>
  assert.deepEqual(s.areaServed, { '@type': 'City', name: 'Thane' })
})

test('breadcrumbs are numbered from 1 with absolute links', () => {
  const b = breadcrumbJsonLd(URL, [{ name: 'Home', path: '' }, { name: 'Pricing', path: '/pricing' }]) as Record<string, any>
  assert.deepEqual(b.itemListElement.map((i: any) => [i.position, i.name, i.item]), [[1, 'Home', `${URL}/`], [2, 'Pricing', `${URL}/pricing`]])
})

test('faq markup carries every question and answer', () => {
  const f = faqJsonLd([{ q: 'A?', a: 'B' }]) as Record<string, any>
  assert.equal(f.mainEntity[0].name, 'A?')
  assert.equal(f.mainEntity[0].acceptedAnswer.text, 'B')
})

test('RO models publish no brand, since the series is not a brand', () => {
  const ld = productJsonLd(getProduct('atlas')!, 'https://example.com')
  assert.equal(ld.brand, undefined)
  assert.equal(ld.name, 'Atlas')
  assert.equal(ld.image, `https://example.com${getProduct('atlas')!.image}`)
})

test('Aerixa products publish Aerixa as the brand', () => {
  const ld = productJsonLd(products.find(p => p.brand === 'Aerixa')!, 'https://example.com')
  assert.deepEqual(ld.brand, { '@type': 'Brand', name: 'Aerixa' })
})

test('no price-less Offer, which search engines flag as invalid', () => {
  assert.equal(productJsonLd(getProduct('brio')!, 'https://example.com').offers, undefined)
})
