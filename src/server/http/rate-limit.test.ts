import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRateLimiter } from './rate-limit.ts'

test('rate limiter allows the limit then blocks until the window passes', () => {
  let now = 0
  const limit = createRateLimiter({ max: 2, windowMs: 1000, now: () => now })
  assert.equal(limit('ip1'), true)
  assert.equal(limit('ip1'), true)
  assert.equal(limit('ip1'), false)
  assert.equal(limit('ip2'), true)
  now = 1001
  assert.equal(limit('ip1'), true)
})

