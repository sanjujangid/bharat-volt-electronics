import { test } from 'node:test'
import assert from 'node:assert/strict'
import { firstError } from './use-whatsapp-form.ts'

test('the first failed field in page order gets focus', () => {
  assert.equal(firstError(['name', 'phone', 'city'], { city: 'x', phone: 'y' }), 'phone')
  assert.equal(firstError(['name', 'phone'], { form: 'x' }), undefined, 'errors off the list move no focus')
  assert.equal(firstError(['name', 'phone'], { name: '' }), undefined, 'a cleared error does not count')
  assert.equal(firstError(['name'], {}), undefined)
})
