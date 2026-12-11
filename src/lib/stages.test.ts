import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canUse3D, stageAt, STAGES } from './stages.ts'

test('stageAt maps progress to a stage and clamps', () => {
  assert.equal(stageAt(0, 9), 0)
  assert.equal(stageAt(0.5, 9), 4)
  assert.equal(stageAt(1, 9), 8)
  assert.equal(stageAt(-1, 9), 0)
  assert.equal(stageAt(2, 9), 8)
})

test('nine stages in order, each with a line on what it does', () => {
  assert.deepEqual(STAGES.map(s => s.name), ['Pre-filter', 'Sediment', 'Carbon', 'RO membrane', 'UV', 'UF', 'TDS adjuster', 'Copper', 'Alkaline and Zinc'])
  for (const s of STAGES) assert.ok(s.does.length > 10, s.name)
})

test('3D only where it will run well', () => {
  const ok = { webgl: () => true, reducedMotion: false, saveData: false, deviceMemory: 8 }
  assert.equal(canUse3D(ok), true)
  assert.equal(canUse3D({ ...ok, webgl: () => false }), false)
  assert.equal(canUse3D({ ...ok, reducedMotion: true }), false)
  assert.equal(canUse3D({ ...ok, saveData: true }), false)
  assert.equal(canUse3D({ ...ok, deviceMemory: 2 }), false)
  assert.equal(canUse3D({ ...ok, deviceMemory: undefined }), true)
})

test('WebGL is probed only after the cheap checks pass', () => {
  let probes = 0
  const webgl = () => { probes++; return true }
  const base = { webgl, reducedMotion: false, saveData: false, deviceMemory: 8 }
  canUse3D({ ...base, reducedMotion: true })
  canUse3D({ ...base, saveData: true })
  canUse3D({ ...base, deviceMemory: 1 })
  assert.equal(probes, 0)
  canUse3D(base)
  assert.equal(probes, 1)
})
