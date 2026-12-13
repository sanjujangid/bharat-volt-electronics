import { test } from 'node:test'
import assert from 'node:assert/strict'
import { emailHtml } from './email.ts'

test('a multi-line message keeps its line breaks in the email', () => {
  const html = emailHtml([['Message', 'Line one\nLine two'], ['Area', undefined]], '9829012345')
  assert.match(html, /<td style="white-space:pre-wrap">Line one\nLine two<\/td>/)
  assert.ok(!html.includes('Area'))
  assert.ok(html.includes('https://wa.me/919829012345'))
})

test('email values are escaped', () => {
  assert.ok(emailHtml([['Name', '<b>x</b>']], '9829012345').includes('&lt;b&gt;x&lt;/b&gt;'))
})
