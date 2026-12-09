import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hold, panelOnRight, side, watchContextLoss } from './showcase.ts'
import { getProduct } from '../content/products.ts'
import { HERO_SLUGS, SHOWCASE_SLUGS, RO_TAB_LABEL } from './showcase.ts'

test('hold rests on whole positions and moves between them', () => {
  assert.equal(hold(1.1), 1)
  assert.equal(hold(1.9), 2)
  assert.ok(hold(1.5) > 1 && hold(1.5) < 2)
})

test('stage alternates sides: left on even products, right on odd', () => {
  assert.equal(side(0), 0)
  assert.equal(side(1), 1)
  assert.equal(side(2), 0)
})

test('panels take the free side only while the stage moves', () => {
  assert.equal(panelOnRight(0, true), true)
  assert.equal(panelOnRight(1, true), false)
  // stage parked on the left (reduced motion): every panel stays right
  assert.equal(panelOnRight(1, false), true)
  assert.equal(panelOnRight(3, false), true)
})

test('watchContextLoss reports a lost WebGL context and stops listening on cleanup', () => {
  const canvas = new EventTarget()
  let lost = 0
  const stop = watchContextLoss(canvas, () => lost++)
  canvas.dispatchEvent(new Event('webglcontextlost'))
  assert.equal(lost, 1)
  stop()
  canvas.dispatchEvent(new Event('webglcontextlost'))
  assert.equal(lost, 1)
})

test('hero and showcase slugs exist in the catalog', () => {
  for (const s of [...HERO_SLUGS, ...SHOWCASE_SLUGS]) assert.ok(getProduct(s), s)
})

test('RO tabs use the model names as given, no invented names', () => {
  assert.equal(RO_TAB_LABEL('Aquaneer'), 'Aquaneer')
  assert.equal(RO_TAB_LABEL('Aquaneer Pro'), 'Pro')
  assert.equal(RO_TAB_LABEL('Aquaneer Copper'), 'Copper')
})
