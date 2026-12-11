import { test } from 'node:test'
import assert from 'node:assert/strict'
import nextConfig from '../../next.config.ts'

test('retired product pages redirect permanently to /ro', async () => {
  const rules = await nextConfig.redirects!()
  for (const slug of ['bharatvolt-aquaneer', 'bharatvolt-aquaneer-pro', 'bharatvolt-aquaneer-copper', 'aqua-royal-blue-ro-cabinet']) {
    const r = rules.find(x => x.source === `/products/${slug}`)
    assert.ok(r, `${slug} has a redirect`)
    assert.equal(r.destination, '/ro')
    assert.equal(r.permanent, true)
  }
})
