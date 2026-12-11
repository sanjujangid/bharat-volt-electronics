import { test } from 'node:test'
import assert from 'node:assert/strict'
import { productJsonLd } from './product-jsonld.ts'
import { getProduct, products } from '../content/products.ts'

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
