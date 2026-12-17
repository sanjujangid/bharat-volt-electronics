import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readPublicEnv, readServerEnv } from './env.ts'

test('public env defaults to the live domain and drops a trailing slash', () => {
  assert.equal(readPublicEnv({}).siteUrl, 'https://bharatvolt.com')
  assert.equal(readPublicEnv({ NEXT_PUBLIC_SITE_URL: 'https://example.in/' }).siteUrl, 'https://example.in')
})

test('an invalid site URL fails with the variable name, not its value', () => {
  assert.throws(() => readPublicEnv({ NEXT_PUBLIC_SITE_URL: 'not a url' }), (e: Error) => e.message.includes('NEXT_PUBLIC_SITE_URL') && !e.message.includes('not a url'))
  assert.throws(() => readPublicEnv({ NEXT_PUBLIC_SITE_URL: 'ftp://x.in' }), /NEXT_PUBLIC_SITE_URL/)
})

test('server env: blanks read as unset, the sender has a default', () => {
  const e = readServerEnv({ RESEND_API_KEY: '', ENQUIRY_EMAIL_TO: '  ', NODE_ENV: 'production' })
  assert.equal(e.resendApiKey, undefined)
  assert.equal(e.enquiryEmailTo, undefined)
  assert.equal(e.emailFrom, 'Bharat Volt <enquiry@bharatvolt.com>')
  assert.equal(e.isProduction, true)
  assert.equal(readServerEnv({}).isProduction, false)
})

test('server env reads every setting', () => {
  const e = readServerEnv({
    RESEND_API_KEY: 're_123', ENQUIRY_EMAIL_TO: 'shop@example.in', EMAIL_FROM: 'Shop <a@example.in>',
    GOOGLE_SITE_VERIFICATION: 'g1', BING_SITE_VERIFICATION: 'b1', INDEXNOW_KEY: 'abcd-1234',
  })
  assert.deepEqual(e, {
    resendApiKey: 're_123', enquiryEmailTo: 'shop@example.in', emailFrom: 'Shop <a@example.in>',
    googleVerification: 'g1', bingVerification: 'b1', indexNowKey: 'abcd-1234', isProduction: false,
  })
})

test('invalid server settings fail with the variable name, never the value', () => {
  assert.throws(() => readServerEnv({ ENQUIRY_EMAIL_TO: 'secret-not-an-email' }), (e: Error) => e.message.includes('ENQUIRY_EMAIL_TO') && !e.message.includes('secret-not-an-email'))
  assert.throws(() => readServerEnv({ INDEXNOW_KEY: 'short' }), /INDEXNOW_KEY/)
  assert.throws(() => readServerEnv({ INDEXNOW_KEY: 'has spaces in it' }), /INDEXNOW_KEY/)
})
