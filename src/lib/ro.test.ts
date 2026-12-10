import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enquiryLabel, glanceTiles, knowMoreMessage, otherColours, planEnquiryLabel, switchableColours } from './ro.ts'
import { getProduct } from '../content/products.ts'
import { PLANS } from '../content/plans.ts'

test('photo-less colours are not switchable', () => {
  const veda = getProduct('aqua-veda')!
  assert.deepEqual(switchableColours(veda).map(c => c.label), ['Black'])
  assert.deepEqual(otherColours(veda), ['Aqua', 'White', 'Blue'])
  assert.deepEqual(switchableColours(getProduct('atlas')!).map(c => c.label), ['Black', 'White'])
  assert.deepEqual(otherColours(getProduct('atlas')!), [])
})

test('an Aerixa product has no colours to switch', () => {
  assert.deepEqual(switchableColours(getProduct('aerixa-kagu-chimney')!), [])
})

test('enquiry label names the colour only when there is a choice', () => {
  const brio = getProduct('brio')!, atlas = getProduct('atlas')!
  assert.equal(enquiryLabel(brio, brio.colours![0]), 'Brio')
  assert.equal(enquiryLabel(atlas, atlas.colours![1]), 'Atlas (White)')
  assert.equal(enquiryLabel(atlas), 'Atlas')
})

test('plan enquiry label carries price and period', () => {
  assert.equal(planEnquiryLabel(PLANS[1]), 'RO Annual Service Plan (₹3,000/year)')
  assert.equal(planEnquiryLabel(PLANS[0]), 'RO Rental Plan (₹500/month)')
})

test('glance tiles match the owner specs', () => {
  assert.deepEqual(glanceTiles(), [
    { value: '7–9', label: 'purification stages' },
    { value: '12–15 L', label: 'per hour' },
    { value: '2,500', label: 'max input TDS (ppm)' },
    { value: '10–15 L', label: 'storage' },
    { value: '24–36 W', label: 'power use' },
    { value: '1 year', label: 'comprehensive warranty' },
  ])
})

test('know-more message carries the chosen colour', () => {
  const atlas = getProduct('atlas')!
  assert.equal(knowMoreMessage(atlas, atlas.colours![1]), 'Hi Bharat Volt, I would like to know the price and details of the Atlas (White).')
  assert.equal(knowMoreMessage(getProduct('brio')!), 'Hi Bharat Volt, I would like to know the price and details of the Brio.')
})
