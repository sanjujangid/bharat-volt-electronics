import { test } from 'node:test'
import assert from 'node:assert/strict'
import { modelSpec, type HobSpec } from './model-spec.ts'

test('chimney width follows the listed size in metres', () => {
  for (const w of [60, 75, 90] as const) {
    const s = modelSpec({ kind: 'chimney', form: 't', glassPanels: 0, width: w })
    assert.equal(s.kind === 'chimney' && s.width, w / 100)
  }
})

test('chimney form and glass panels pass through', () => {
  for (const form of ['t', 'curved', 'vertical', 'pyramid', 'ductless'] as const) {
    const s = modelSpec({ kind: 'chimney', form, glassPanels: 3, width: 90 })
    assert.equal(s.kind === 'chimney' && s.form, form)
    assert.equal(s.kind === 'chimney' && s.glassPanels, 3)
  }
})

for (const support of ['square', 'ring'] as const) {
  test(`hob (${support}): 4 burners inside the top with a 3 cm margin, not overlapping`, () => {
    const s = modelSpec({ kind: 'hob', burners: 4, support }) as HobSpec
    assert.equal(s.support, support)
    assert.equal(s.burners.length, 4)
    for (const b of s.burners) {
      assert.ok(Math.abs(b.x) + b.r + 0.03 <= s.width / 2, `x ${b.x}`)
      assert.ok(Math.abs(b.z) + b.r + 0.03 <= s.depth / 2, `z ${b.z}`)
    }
    for (let i = 0; i < 4; i++)
      for (let j = i + 1; j < 4; j++) {
        const a = s.burners[i], b = s.burners[j]
        assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > a.r + b.r + 0.04)
      }
  })
}

test('cylinder geyser is taller than instant geyser', () => {
  const c = modelSpec({ kind: 'geyser', form: 'cylinder' })
  const i = modelSpec({ kind: 'geyser', form: 'instant' })
  assert.ok(c.kind === 'geyser' && i.kind === 'geyser' && c.height > i.height)
})

test('cabinet keeps its finish and a footprint matching its size', () => {
  const s = modelSpec({ kind: 'cabinet', finish: 'blue' })
  assert.equal(s.kind, 'cabinet')
  if (s.kind !== 'cabinet') return
  assert.equal(s.finish, 'blue')
  assert.deepEqual(s.footprint, [s.width, s.depth])
})

test('ro has 3 visible stages and keeps model name and body', () => {
  const s = modelSpec({ kind: 'ro', model: 'Aquaneer Pro', body: 'graphite' })
  assert.equal(s.kind, 'ro')
  if (s.kind !== 'ro') return
  assert.equal(s.stages, 3)
  assert.equal(s.model, 'Aquaneer Pro')
  assert.equal(s.body, 'graphite')
})

test('every family yields a positive footprint for the floor shadow', () => {
  const vs = [
    { kind: 'induction' }, { kind: 'airfryer' }, { kind: 'geyser', form: 'diamond' },
    { kind: 'ro', model: 'Aquaneer', body: 'white' }, { kind: 'hob', burners: 4, support: 'ring' },
    { kind: 'chimney', form: 'pyramid', glassPanels: 0, width: 60 },
  ] as const
  for (const v of vs) {
    const s = modelSpec(v)
    assert.ok(s.footprint[0] > 0 && s.footprint[1] > 0, v.kind)
  }
})
