/**
 * Fixed-window, in-memory limiter. Per server instance only: on Vercel each
 * warm function keeps its own counts. Good enough to stop a single client
 * hammering the enquiry form; not a global guarantee.
 */
export function createRateLimiter({
  max,
  windowMs,
  now = Date.now,
}: {
  max: number
  windowMs: number
  now?: () => number
}) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  return function allow(key: string): boolean {
    const t = now()
    const rec = hits.get(key)
    if (!rec || t >= rec.resetAt) {
      if (hits.size > 5000) {
        for (const [k, v] of hits) if (t >= v.resetAt) hits.delete(k)
      }
      hits.set(key, { count: 1, resetAt: t + windowMs })
      return true
    }
    if (rec.count >= max) return false
    rec.count++
    return true
  }
}
