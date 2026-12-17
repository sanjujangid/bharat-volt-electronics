import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  parseEnquiry,
  normalizePhone,
  buildWhatsAppMessage,
  whatsappUrl,
  escapeHtml,
} from './enquiry.ts'
import { createRateLimiter } from './rate-limit.ts'

test('normalizePhone accepts Indian mobiles with common prefixes', () => {
  assert.equal(normalizePhone('9876543210'), '9876543210')
  assert.equal(normalizePhone('+91 98765 43210'), '9876543210')
  assert.equal(normalizePhone('09876543210'), '9876543210')
  assert.equal(normalizePhone('91-98765-43210'), '9876543210')
})

test('normalizePhone rejects numbers that are not Indian mobiles', () => {
  assert.equal(normalizePhone('12345'), null)
  assert.equal(normalizePhone('5876543210'), null) // must start 6-9
  assert.equal(normalizePhone('98765432101'), null)
  assert.equal(normalizePhone('abcdefghij'), null)
})

test('parseEnquiry returns clean data for a valid enquiry', () => {
  const r = parseEnquiry({
    name: '  Ravi Meena ',
    phone: '+91 98290 12345',
    area: 'Jhotwara',
    product: 'Aerixa Ather 60 Kitchen Chimney',
    message: 'Need fitting this week',
    website: '',
  })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(r.data, {
    name: 'Ravi Meena',
    phone: '9829012345',
    area: 'Jhotwara',
    product: 'Aerixa Ather 60 Kitchen Chimney',
    message: 'Need fitting this week',
  })
})

test('parseEnquiry rejects a missing name or bad phone', () => {
  assert.equal(parseEnquiry({ name: '', phone: '9829012345' }).ok, false)
  assert.equal(parseEnquiry({ name: 'Ravi', phone: '123' }).ok, false)
})

test('parseEnquiry rejects overlong fields', () => {
  assert.equal(parseEnquiry({ name: 'R'.repeat(61), phone: '9829012345' }).ok, false)
  assert.equal(parseEnquiry({ name: 'Ravi', phone: '9829012345', message: 'x'.repeat(501) }).ok, false)
})

test('parseEnquiry flags a filled honeypot as spam', () => {
  const r = parseEnquiry({ name: 'Bot', phone: '9829012345', website: 'http://spam.example' })
  assert.equal(r.ok, false)
  if (r.ok) return
  assert.equal(r.spam, true)
})

test('parseEnquiry ignores unknown fields (no mass assignment)', () => {
  const r = parseEnquiry({ name: 'Ravi', phone: '9829012345', isAdmin: true, to: 'x@y.z' })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(Object.keys(r.data).sort(), ['name', 'phone'])
})

test('buildWhatsAppMessage includes only provided details', () => {
  const full = buildWhatsAppMessage({
    name: 'Ravi', phone: '9829012345', product: 'Aerixa Ather 60', area: 'Jhotwara', message: 'Fitting this week?',
  })
  assert.equal(
    full,
    'Hi Bharat Volt, I am Ravi. I am interested in Aerixa Ather 60. Area: Jhotwara.\nFitting this week?',
  )
  assert.equal(
    buildWhatsAppMessage({ name: 'Ravi', phone: '9829012345' }),
    'Hi Bharat Volt, I am Ravi. I would like to know more about your products.',
  )
})

test('whatsappUrl strips non-digits from the number and encodes the text', () => {
  assert.equal(
    whatsappUrl('+91 90000 00000', 'Hi & bye?'),
    'https://wa.me/919000000000?text=Hi%20%26%20bye%3F',
  )
})

test('escapeHtml neutralises markup', () => {
  assert.equal(escapeHtml(`<img src=x onerror="a">&'`), '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;')
})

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

test('a filled honeypot is spam even when other fields are junk, so bots learn nothing', () => {
  assert.deepEqual(parseEnquiry({ website: 'http://spam.example', phone: '12' }), { ok: false, spam: true })
})
