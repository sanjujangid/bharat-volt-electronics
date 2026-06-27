import { NextRequest, NextResponse } from 'next/server'

// ── Simple in-memory rate limiter ──────────────────
// For production use Redis (e.g. Upstash) instead
const rateStore = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now()
  const record = rateStore.get(key)

  if (!record || now > record.resetAt) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs })
    return true // allowed
  }

  if (record.count >= maxRequests) return false // blocked

  record.count++
  return true
}

export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'unknown'
  )
}

// ── CORS ───────────────────────────────────────────
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? '').split(',').filter(Boolean)

export function addCorsHeaders(
  response: NextResponse,
  request: NextRequest
): NextResponse {
  const origin = request.headers.get('origin') ?? ''

  if (
    process.env.NODE_ENV === 'development' ||
    ALLOWED_ORIGINS.includes(origin) ||
    ALLOWED_ORIGINS.includes('*')
  ) {
    response.headers.set('Access-Control-Allow-Origin', origin || '*')
    response.headers.set('Access-Control-Allow-Credentials', 'true')
    response.headers.set(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, PATCH, DELETE, OPTIONS'
    )
    response.headers.set(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, X-Requested-With'
    )
  }

  return response
}

// ── Body size limiter ──────────────────────────────
export async function parseBody<T>(request: NextRequest, maxBytes = 1_000_000): Promise<T> {
  const contentLength = parseInt(request.headers.get('content-length') ?? '0')
  if (contentLength > maxBytes) {
    throw new Error('Request body too large')
  }
  return request.json() as Promise<T>
}

// ── Security headers ───────────────────────────────
export function addSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'SAMEORIGIN')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  return response
}
