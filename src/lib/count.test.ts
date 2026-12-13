import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countAt, countBetween } from './count.ts'

test('final frame is the source string exactly', () => {
  for (const v of ['7–9', '12–15', '2,500', '10–15', '24–36', '1']) assert.equal(countAt(v, 1), v)
})
test('ranges count both ends from zero', () => {
  assert.equal(countAt('12–15', 0), '0–0')
  assert.equal(countAt('12–15', 0.5), '6–8')
})
test('separators survive mid-count', () => {
  assert.equal(countAt('2,500', 0.5), '1,250')
  assert.equal(countAt('2,500', 0.1), '250')
})
test('t is clamped to [0, 1]', () => {
  assert.equal(countAt('24–36', 2), '24–36')
  assert.equal(countAt('24–36', -1), '0–0')
})

test('countBetween runs from one reading to the next', () => {
  assert.equal(countBetween(900, 40, 0), 900)
  assert.equal(countBetween(900, 40, 0.5), 470)
  assert.equal(countBetween(900, 40, 1), 40)
  assert.equal(countBetween(40, 110, 2), 110)
  assert.equal(countBetween(40, 110, -1), 40)
})
