import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PLANS, pickPlans } from './plans.ts'

test('three plans with the owner prices', () => {
  assert.deepEqual(PLANS.map(p => [p.slug, p.price, p.period]),
    [['ro-rental', '₹500', '/month'], ['ro-annual', '₹3,000', '/year'], ['aerixa-annual', '₹3,000', '/year']])
  assert.match(PLANS[0].note!, /₹2,000 refundable/)
})

test('annual RO plan names what it excludes', () => {
  assert.deepEqual(PLANS[1].excludes, ['RO membrane', 'Pump', 'SMPS adaptor', 'UV lamp', 'Solenoid valve'])
})

test('Aerixa plan bills parts separately', () => {
  assert.equal(PLANS[2].note, 'Spare parts extra')
  assert.match(PLANS[2].excludes.join(' '), /billed separately/)
})

test('pickPlans returns the plans asked for, in that order', () => {
  assert.deepEqual(pickPlans(['ro-annual', 'ro-rental']).map(p => p.slug), ['ro-annual', 'ro-rental'])
  assert.deepEqual(pickPlans(['aerixa-annual']).map(p => p.name), ['Aerixa Service Plan'])
})
