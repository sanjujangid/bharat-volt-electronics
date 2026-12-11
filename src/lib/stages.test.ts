import { test } from 'node:test'
import assert from 'node:assert/strict'
import { STAGES, STAGE_GROUPS } from './stages.ts'

test('nine stages in order, each with a line on what it does', () => {
  assert.deepEqual(STAGES.map(s => s.name), ['Pre-filter', 'Sediment', 'Carbon', 'RO membrane', 'UV', 'UF', 'TDS adjuster', 'Copper', 'Alkaline and Zinc'])
  for (const s of STAGES) assert.ok(s.does.length > 10, s.name)
})

test('three jobs cover all nine stages, in order, once each', () => {
  assert.deepEqual(STAGE_GROUPS.map(g => g.title), ['Catches the dirt', 'Makes it safe', 'Gives back taste'])
  assert.deepEqual(STAGE_GROUPS.flatMap(g => g.stages), STAGES.map(s => s.name))
  assert.equal(STAGE_GROUPS[0].line, 'Sand, rust, silt, chlorine and bad smell.')
  assert.equal(STAGE_GROUPS[1].line, 'Dissolved salts, heavy metals, bacteria and viruses.')
  assert.equal(STAGE_GROUPS[2].line, 'The right minerals, a trace of copper and a softer taste.')
})
