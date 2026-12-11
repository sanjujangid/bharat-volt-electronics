import { test } from 'node:test'
import assert from 'node:assert/strict'
import { radioKeyIndex } from './radio.ts'

test('arrow keys move through the radios and wrap', () => {
  assert.equal(radioKeyIndex('ArrowRight', 0, 3), 1)
  assert.equal(radioKeyIndex('ArrowDown', 2, 3), 0)
  assert.equal(radioKeyIndex('ArrowLeft', 0, 3), 2)
  assert.equal(radioKeyIndex('ArrowUp', 1, 3), 0)
  assert.equal(radioKeyIndex('Home', 2, 3), 0)
  assert.equal(radioKeyIndex('End', 0, 3), 2)
})

test('other keys leave the choice alone', () => {
  assert.equal(radioKeyIndex('Tab', 1, 3), null)
  assert.equal(radioKeyIndex('a', 1, 3), null)
})
