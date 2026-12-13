import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cityCheckMessage } from './coverage.ts'

const ASK = 'Hi Bharat Volt, do you fit and service RO purifiers in '

test('the city check asks about the trimmed city', () => {
  assert.equal(cityCheckMessage('  Pune '), `${ASK}Pune?`)
  assert.equal(cityCheckMessage('Navi   Mumbai'), `${ASK}Navi Mumbai?`)
})

test('an empty city gives no message, so the field can ask for one', () => {
  assert.equal(cityCheckMessage(''), null)
  assert.equal(cityCheckMessage(' \t '), null)
})

test('the city is capped at 60 characters without splitting an emoji', () => {
  const city = (m: string | null) => m!.slice(ASK.length, -1)
  assert.equal(city(cityCheckMessage('x'.repeat(80))), 'x'.repeat(60))
  const m = cityCheckMessage('a'.repeat(59) + '😀😀')
  assert.equal(city(m), 'a'.repeat(59) + '😀')
  assert.doesNotThrow(() => encodeURIComponent(m!))
})

test('a joined emoji at the cap is kept whole, not cut after its first person', () => {
  const city = (m: string | null) => m!.slice(ASK.length, -1)
  const family = '👨‍👩‍👧'
  assert.equal(city(cityCheckMessage('a'.repeat(59) + family + 'b')), 'a'.repeat(59) + family)
})

test('a lone surrogate is dropped, so the WhatsApp link can be built', () => {
  const m = cityCheckMessage('Pune \uD83D')
  assert.equal(m, `${ASK}Pune?`)
  assert.doesNotThrow(() => encodeURIComponent(m!))
})
