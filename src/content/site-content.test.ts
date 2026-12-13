import { test } from 'node:test'
import assert from 'node:assert/strict'
import { faqs, faqsByQuestion } from './site-content.ts'

test("the cities answer states today's coverage and the next step", () => {
  assert.equal(faqs.find(f => f.q === 'Which cities do you cover?')?.a,
    'We sell, fit and service RO purifiers and kitchen appliances in Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar, at the same plan prices in every city, and we are adding technicians in more cities. In another city, send us your city on WhatsApp and we tell you before you pay whether a technician can reach you. In Jaipur, orders confirmed before 4 pm are usually delivered the same day, and chimney fitting is free.')
  assert.ok(!faqs.some(f => f.q === 'Do you deliver and fit in Jaipur?'))
})

test('the buy answer points to both stores', () => {
  assert.match(faqs.find(f => f.q === 'How do I buy a product?')!.a, /or visit our store in Jaipur or Vasai-Virar\./)
})

test('faqsByQuestion picks the plan questions in order and fails on a renamed one', () => {
  const qs = ['Why are purifier prices not shown?', 'How does the RO rental work?']
  assert.deepEqual(faqsByQuestion(qs).map(f => f.q), qs)
  assert.throws(() => faqsByQuestion(['Gone?']), /No FAQ: Gone\?/)
})
