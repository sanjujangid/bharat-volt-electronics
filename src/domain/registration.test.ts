import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gstState, isValidGstin, isValidUdyam, udyamState } from './registration.ts'
import { registrations } from '../config/site.ts'

test('a real GSTIN passes the checksum', () => {
  assert.equal(isValidGstin('27DGGPJ6914M1ZX'), true)
})

test('a GSTIN with one wrong character fails the checksum', () => {
  assert.equal(isValidGstin('27DGGPJ6914M1ZY'), false)
  assert.equal(isValidGstin('27DGGPJ6915M1ZX'), false)
  assert.equal(isValidGstin('27DGGPJ6914M1Z'), false)
})

test('GSTIN and Udyam state codes name the state', () => {
  assert.equal(gstState('27DGGPJ6914M1ZX'), 'Maharashtra')
  assert.equal(gstState('08ABCDE1234F1Z5'), 'Rajasthan')
  assert.equal(udyamState('UDYAM-MH-17-0240148'), 'Maharashtra')
  assert.equal(isValidUdyam('UDYAM-MH-17-0240148'), true)
  assert.equal(isValidUdyam('UDYAM-MH-17-024014'), false)
})

test('every published registration is valid and belongs to the location it is shown with', () => {
  for (const r of registrations) {
    if (r.kind === 'gst') {
      assert.ok(isValidGstin(r.number), r.number)
      assert.equal(gstState(r.number), r.location.state)
    } else {
      assert.ok(isValidUdyam(r.number), r.number)
      assert.equal(udyamState(r.number), r.location.state)
    }
    assert.match(r.verifyUrl, /^https:\/\/[a-z.]+\.gov\.in\//)
  }
})
