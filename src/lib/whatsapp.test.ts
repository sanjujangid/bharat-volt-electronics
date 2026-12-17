import { test } from 'node:test'
import assert from 'node:assert/strict'
import { whatsappUrl } from './whatsapp.ts'

test('whatsappUrl strips non-digits from the number and encodes the text', () => {
  assert.equal(
    whatsappUrl('+91 90000 00000', 'Hi & bye?'),
    'https://wa.me/919000000000?text=Hi%20%26%20bye%3F',
  )
})

