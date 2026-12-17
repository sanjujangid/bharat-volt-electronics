import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PLANS, pickPlans } from './plans.ts'

test('three plans with the owner prices', () => {
  assert.deepEqual(PLANS.map(p => [p.slug, p.price, p.period]),
    [['ro-rental', '₹499', '/month'], ['ro-annual', '₹2,999', '/year'], ['aerixa-annual', '₹2,999', '/year']])
  assert.match(PLANS[0].note!, /₹1,999 refundable/)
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

test('the rental also comes at ₹399/month on a 12-month plan, same deposit', () => {
  assert.deepEqual(PLANS[0].commitment, { price: '₹399', period: '/month', term: 'on a 12-month plan' })
  assert.equal(PLANS[1].commitment, undefined)
})

test('every plan price includes GST', () => {
  for (const p of PLANS) assert.equal(p.gstIncluded, true, p.slug)
})
