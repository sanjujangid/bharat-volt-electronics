import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enquiryLabel, knowMoreMessage, otherColours, planEnquiryLabel, specStats, switchableColours } from './ro.ts'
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
  const atlas = getProduct('atlas')!
  assert.equal(knowMoreMessage(atlas, atlas.colours![1]), 'Hi Bharat Volt, I would like to know the price and details of the Atlas (White).')
  assert.equal(knowMoreMessage(getProduct('brio')!), 'Hi Bharat Volt, I would like to know the price and details of the Brio.')
})
