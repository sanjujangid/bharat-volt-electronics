import { test } from 'node:test'
import assert from 'node:assert/strict'
import { watchContextLoss } from './webgl.ts'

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

