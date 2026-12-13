/**
 * A count-up frame: every integer in value scaled by t (clamped to [0, 1]) and rounded.
 * Thousands separators come back only where the source number had them.
 */
export function countAt(value: string, t: number): string {
  const k = Math.min(Math.max(t, 0), 1)
  return value.replace(/\d[\d,]*/g, m => {
    const n = Math.round(Number(m.replaceAll(',', '')) * k)
    return m.includes(',') ? n.toLocaleString('en-US') : String(n)
  })
}

/** A reading mid-count: from one value to the next at t, clamped to [0, 1] and rounded */
export function countBetween(from: number, to: number, t: number): number {
  const k = Math.min(Math.max(t, 0), 1)
  return Math.round(from + (to - from) * k)
}
