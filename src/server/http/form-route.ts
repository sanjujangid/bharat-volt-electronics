import type { ParseResult } from '../../domain/parse-result.ts'
import { clientIp } from './client-ip.ts'
import { createRateLimiter } from './rate-limit.ts'
import { readCapped } from './read-capped.ts'

type Options<T> = {
  /** Checks the posted JSON; a filled honeypot comes back as spam */
  parse: (body: unknown) => ParseResult<T>
  /** Delivers the clean form; false or a throw means it was not delivered */
  send: (data: T) => Promise<boolean>
  /** Shown when one IP posts too often */
  tooMany: string
  max?: number
  windowMs?: number
  maxBytes?: number
}

/**
 * A POST handler for a form: rate limit per IP, size cap, JSON, validation, delivery.
 * Answers 429, 413, 400, 422 (with field errors), 502 (not delivered) or 200.
 * Spam gets a fake 200 so bots don't retry with variations.
 */
export function createFormRoute<T>({ parse, send, tooMany, max = 5, windowMs = 10 * 60 * 1000, maxBytes = 4_000 }: Options<T>) {
  const allow = createRateLimiter({ max, windowMs })

  return async function POST(request: Request): Promise<Response> {
    if (!allow(clientIp(request.headers))) return Response.json({ ok: false, error: tooMany }, { status: 429 })

    const read = await readCapped(request, maxBytes)
    if (!read.ok) return Response.json({ ok: false }, { status: 413 })

    let body: unknown
    try {
      body = JSON.parse(read.raw)
    } catch {
      return Response.json({ ok: false }, { status: 400 })
    }

    const result = parse(body)
    if (!result.ok) {
      if (result.spam) return Response.json({ ok: true })
      return Response.json({ ok: false, errors: result.errors }, { status: 422 })
    }

    let sent = false
    try {
      sent = await send(result.data)
    } catch (err) {
      console.error('[form] send threw:', err instanceof Error ? err.name : 'unknown')
    }
    return Response.json({ ok: sent }, { status: sent ? 200 : 502 })
  }
}
