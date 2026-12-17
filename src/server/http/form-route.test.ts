import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createFormRoute } from './form-route.ts'
import type { ParseResult } from '../../domain/parse-result.ts'

type D = { name: string }
const parse = (b: unknown): ParseResult<D> => {
  const o = b as Record<string, unknown>
  if (o?.website) return { ok: false, spam: true }
  return typeof o?.name === 'string' ? { ok: true, data: { name: o.name } } : { ok: false, errors: { name: 'Enter your name' } }
}
const post = (body: string, ip = '1.1.1.1') => new Request('http://x/api', { method: 'POST', body, headers: { 'x-real-ip': ip } })
const quiet = <T>(fn: () => Promise<T>) => { const e = console.error; console.error = () => {}; return fn().finally(() => { console.error = e }) }

test('a valid form is sent and answers 200', async () => {
  const sent: D[] = []
  const route = createFormRoute({ parse, send: async d => { sent.push(d); return true }, tooMany: 'Slow down' })
  const r = await route(post('{"name":"Asha"}'))
  assert.equal(r.status, 200)
  assert.deepEqual(await r.json(), { ok: true })
  assert.deepEqual(sent, [{ name: 'Asha' }])
})

test('the 6th request from one IP inside the window answers 429 with the message', async () => {
  const route = createFormRoute({ parse, send: async () => true, tooMany: 'Slow down' })
  for (let i = 0; i < 5; i++) assert.equal((await route(post('{"name":"A"}', '5.5.5.5'))).status, 200)
  const r = await route(post('{"name":"A"}', '5.5.5.5'))
  assert.equal(r.status, 429)
  assert.deepEqual(await r.json(), { ok: false, error: 'Slow down' })
  assert.equal((await route(post('{"name":"A"}', '6.6.6.6'))).status, 200, 'another IP is not blocked')
})

test('oversized body 413, bad JSON 400, invalid fields 422 with errors', async () => {
  const route = createFormRoute({ parse, send: async () => true, tooMany: 'x' })
  assert.equal((await route(post('x'.repeat(4001)))).status, 413)
  assert.equal((await route(post('{nope'))).status, 400)
  const r = await route(post('{}'))
  assert.equal(r.status, 422)
  assert.deepEqual(await r.json(), { ok: false, errors: { name: 'Enter your name' } })
})

test('a filled honeypot gets a fake success and nothing is sent', async () => {
  let calls = 0
  const route = createFormRoute({ parse, send: async () => { calls++; return true }, tooMany: 'x' })
  const r = await route(post('{"name":"A","website":"spam.example"}'))
  assert.equal(r.status, 200)
  assert.deepEqual(await r.json(), { ok: true })
  assert.equal(calls, 0)
})

test('a failed or throwing send answers 502, never 500', async () => {
  assert.equal((await createFormRoute({ parse, send: async () => false, tooMany: 'x' })(post('{"name":"A"}'))).status, 502)
  const r = await quiet(() => createFormRoute({ parse, send: async () => { throw new Error('provider down') }, tooMany: 'x' })(post('{"name":"A"}')))
  assert.equal(r.status, 502)
  assert.deepEqual(await r.json(), { ok: false })
})
