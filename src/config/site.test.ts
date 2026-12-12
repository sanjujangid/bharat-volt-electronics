import { test } from 'node:test'
import assert from 'node:assert/strict'
import { coverageList, listJoin, site } from './site.ts'

test('coverage is the five places we fit and service today', () => {
  assert.deepEqual([...site.coverage], ['Jaipur', 'Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar'])
  assert.equal(coverageList, 'Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar')
})

test('listJoin uses commas and a final "and"', () => {
  assert.equal(listJoin([]), '')
  assert.equal(listJoin(['Jaipur']), 'Jaipur')
  assert.equal(listJoin(['Jaipur', 'Mumbai']), 'Jaipur and Mumbai')
})
