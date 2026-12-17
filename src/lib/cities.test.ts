import { test } from 'node:test'
import assert from 'node:assert/strict'
import { citySlug, cityPages, cityBySlug } from './cities.ts'

test('one rental page per coverage city, with a clean slug', () => {
  assert.deepEqual(cityPages().map(c => c.slug), ['jaipur', 'mumbai', 'thane', 'navi-mumbai', 'vasai-virar'])
  assert.equal(citySlug('Navi Mumbai'), 'navi-mumbai')
})

test('Jaipur is served from the Jaipur store, the Mumbai region from the Vasai-Virar branch', () => {
  assert.equal(cityBySlug('jaipur')?.store, 'jaipur')
  for (const s of ['mumbai', 'thane', 'navi-mumbai', 'vasai-virar']) assert.equal(cityBySlug(s)?.store, 'branch')
})

test('a city we do not serve has no page', () => {
  assert.equal(cityBySlug('delhi'), undefined)
  assert.equal(cityBySlug(''), undefined)
})
