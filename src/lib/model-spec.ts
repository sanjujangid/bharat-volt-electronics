import type { CabinetVisual, ChimneyVisual, GeyserVisual, ROVisual, Visual } from '@/content/products'

/** Real-world proportions in metres, so each 3D model matches its listing. footprint = [x, z] for the floor shadow. */
type Base = { footprint: [number, number] }

export type ChimneySpec = Base & {
  kind: 'chimney'
  width: number
  depth: number
  form: ChimneyVisual['form']
  glassPanels: ChimneyVisual['glassPanels']
}
export type Burner = { x: number; z: number; r: number }
export type HobSpec = Base & { kind: 'hob'; width: number; depth: number; burners: Burner[]; support: 'square' | 'ring' }
export type InductionSpec = Base & { kind: 'induction'; width: number; depth: number }
export type GeyserSpec = Base & { kind: 'geyser'; form: GeyserVisual['form']; width: number; height: number; depth: number }
export type AirFryerSpec = Base & { kind: 'airfryer'; radius: number; height: number }
export type ROSpec = Base & {
  kind: 'ro'
  width: number
  height: number
  depth: number
  stages: 3
  model: string
  body: ROVisual['body']
}
export type CabinetSpec = Base & { kind: 'cabinet'; width: number; height: number; depth: number; finish: CabinetVisual['finish'] }
export type Spec = ChimneySpec | HobSpec | InductionSpec | GeyserSpec | AirFryerSpec | ROSpec | CabinetSpec

const GEYSER: Record<GeyserVisual['form'], [number, number, number]> = {
  instant: [0.3, 0.42, 0.14],
  tank: [0.36, 0.48, 0.34],
  diamond: [0.46, 0.46, 0.3],
  cylinder: [0.34, 0.58, 0.34],
}

export function modelSpec(v: Visual): Spec {
  switch (v.kind) {
    case 'chimney': {
      const width = v.width / 100
      return { kind: 'chimney', width, depth: 0.5, form: v.form, glassPanels: v.glassPanels, footprint: [width, 0.5] }
    }
    case 'hob': {
      const burners = [-1, 1].flatMap(z => [-1, 1].map(x => ({ x: x * 0.2, z: z * 0.11, r: 0.075 })))
      return { kind: 'hob', width: 0.74, depth: 0.52, burners, support: v.support, footprint: [0.74, 0.52] }
    }
    case 'induction':
      return { kind: 'induction', width: 0.36, depth: 0.28, footprint: [0.36, 0.28] }
    case 'geyser': {
      const [width, height, depth] = GEYSER[v.form]
      return { kind: 'geyser', form: v.form, width, height, depth, footprint: [width, depth] }
    }
    case 'airfryer':
      return { kind: 'airfryer', radius: 0.15, height: 0.32, footprint: [0.3, 0.3] }
    case 'ro':
      return { kind: 'ro', width: 0.3, height: 0.46, depth: 0.26, stages: 3, model: v.model, body: v.body, footprint: [0.3, 0.26] }
    case 'cabinet':
      return { kind: 'cabinet', width: 0.34, height: 0.44, depth: 0.22, finish: v.finish, footprint: [0.34, 0.22] }
  }
}
