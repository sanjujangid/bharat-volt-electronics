/**
 * The caller's IP, for rate limiting. Platform headers come first because the
 * host sets them itself; x-forwarded-for can be prefilled by the caller off-platform.
 * With no IP at all every such caller shares one bucket.
 */
export function clientIp(headers: Headers): string {
  const first = (v: string | null) => v?.split(',')[0]?.trim() || undefined
  return first(headers.get('x-vercel-forwarded-for')) ?? first(headers.get('x-real-ip')) ?? first(headers.get('x-forwarded-for')) ?? 'unknown'
}
