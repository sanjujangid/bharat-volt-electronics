import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clientIp } from './client-ip.ts'

const h = (o: Record<string, string>) => new Headers(o)

test("the platform's own header wins over a forged x-forwarded-for", () => {
  assert.equal(clientIp(h({ 'x-vercel-forwarded-for': '1.1.1.1', 'x-forwarded-for': '9.9.9.9' })), '1.1.1.1')
  assert.equal(clientIp(h({ 'x-real-ip': '2.2.2.2', 'x-forwarded-for': '9.9.9.9' })), '2.2.2.2')
})

test('falls back to the first x-forwarded-for entry, then to one shared bucket', () => {
  assert.equal(clientIp(h({ 'x-forwarded-for': ' 3.3.3.3 , 4.4.4.4' })), '3.3.3.3')
  assert.equal(clientIp(h({})), 'unknown')
  assert.equal(clientIp(h({ 'x-forwarded-for': ' , ' })), 'unknown')
})
