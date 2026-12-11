/** The purification stages shown in "Inside the purifier", and the rules for when its 3D view runs */

export const STAGES: { name: string; does: string }[] = [
  { name: 'Pre-filter', does: 'Catches sand, rust and visible dirt before anything else' },
  { name: 'Sediment', does: 'Traps fine silt and particles down to a few microns' },
  { name: 'Carbon', does: 'Absorbs chlorine, odour and bad taste' },
  { name: 'RO membrane', does: 'Removes dissolved salts, heavy metals and hardness' },
  { name: 'UV', does: 'Ultraviolet light stops bacteria and viruses from multiplying' },
  { name: 'UF', does: 'A hollow-fibre membrane holds back what UV leaves behind' },
  { name: 'TDS adjuster', does: 'Sets the mineral level to suit your source water' },
  { name: 'Copper', does: 'Adds the trace of copper people keep a copper pot for' },
  { name: 'Alkaline and Zinc', does: 'Lifts the pH and adds zinc for a softer, fuller taste' },
]

/** Stage index for a scroll progress in [0, 1]; out-of-range progress is clamped */
export function stageAt(progress: number, n: number): number {
  const p = Math.min(Math.max(progress, 0), 1)
  return Math.min(n - 1, Math.floor(p * n))
}

export type Env = { webgl: () => boolean; reducedMotion: boolean; saveData: boolean; deviceMemory?: number }

/**
 * 3D runs only with motion allowed, no data saver, more than 2 GB of memory
 * (unknown counts as enough) and WebGL. The WebGL probe opens a GPU context,
 * so it runs last, only when every cheap check has passed.
 */
export function canUse3D(e: Env): boolean {
  return !e.reducedMotion && !e.saveData && (e.deviceMemory === undefined || e.deviceMemory > 2) && e.webgl()
}
