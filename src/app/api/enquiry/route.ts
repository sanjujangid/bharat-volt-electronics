import { parseEnquiry } from '@/lib/enquiry/enquiry'
import { createRateLimiter } from '@/lib/enquiry/rate-limit'
import { readCapped } from '@/lib/enquiry/body'
import { sendEnquiryEmail } from '@/lib/email'

const allow = createRateLimiter({ max: 5, windowMs: 10 * 60 * 1000 })
const MAX_BYTES = 4_000

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!allow(ip)) return Response.json({ ok: false, error: 'Too many enquiries, try again later' }, { status: 429 })

  const read = await readCapped(request, MAX_BYTES)
  if (!read.ok) return Response.json({ ok: false }, { status: 413 })

  let body: unknown
  try {
    body = JSON.parse(read.raw)
  } catch {
    return Response.json({ ok: false }, { status: 400 })
  }

  const result = parseEnquiry(body)
  if (!result.ok) {
    // Pretend success to bots so they don't retry with variations
    if (result.spam) return Response.json({ ok: true })
    return Response.json({ ok: false, errors: result.errors }, { status: 422 })
  }

  const sent = await sendEnquiryEmail(result.data)
  return Response.json({ ok: sent }, { status: sent ? 200 : 502 })
}
