/** Pure helpers for the home showcases (kept out of the client components so they can be tested). */

export const HERO_SLUGS = ['bharatvolt-aquaneer-pro', 'aerixa-kagu-chimney', 'aerixa-premium-4-burner-hob'] as const
export const SHOWCASE_SLUGS = [
  'aerixa-kagu-chimney', 'aerixa-premium-4-burner-hob', 'aerixa-osmos-geyser', 'aerixa-lumina-induction', 'aerixa-air-fryer',
] as const

/** Holds each product still for the middle of its stretch, moves only between them */
export function hold(v: number) {
  const i = Math.floor(v)
  const f = v - i
  const t = Math.min(Math.max((f - 0.3) / 0.4, 0), 1)
  return i + t * t * (3 - 2 * t)
}

/** 0 = stage on the left, 1 = on the right; alternates per product */
export const side = (v: number) => (1 - Math.cos(Math.PI * hold(v))) / 2

/** The description takes the side the stage is not on; a parked stage stays left, so panels stay right */
export const panelOnRight = (i: number, stageMoves: boolean) => !stageMoves || i % 2 === 0

/** Short tab label: the suffix after "Aquaneer", or the full name for the base model */
export const RO_TAB_LABEL = (model: string) => model.replace(/^Aquaneer /, '')

/** Calls onLost when the browser drops the WebGL context; returns the cleanup */
export function watchContextLoss(canvas: EventTarget, onLost: () => void) {
  const h = () => onLost()
  canvas.addEventListener('webglcontextlost', h)
  return () => canvas.removeEventListener('webglcontextlost', h)
}
