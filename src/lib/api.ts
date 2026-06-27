import { NextRequest, NextResponse } from 'next/server'
import { prisma } from './prisma'

// ── Password hashing (using Web Crypto API — no dependencies) ──
async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomUUID()
  const encoder = new TextEncoder()
  const data = encoder.encode(password + salt)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
  return `${salt}:${hashHex}`
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, storedHash] = stored.split(':')
  const encoder = new TextEncoder()
  const data = encoder.encode(password + salt)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
  return hashHex === storedHash
}

// ── Session token ──────────────────────────────────
function generateToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('')
}

const SESSION_DURATION_DAYS = 30

// ── Auth helpers ───────────────────────────────────
export async function createSession(
  userId: number,
  ipAddress?: string,
  userAgent?: string
) {
  const token = generateToken()
  const expiresAt = new Date(Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000)

  const session = await prisma.session.create({
    data: { userId, token, expiresAt, ipAddress, userAgent },
  })

  return { session, token }
}

export async function getSessionUser(request: NextRequest) {
  const token =
    request.cookies.get('bv-session')?.value ??
    request.headers.get('authorization')?.replace('Bearer ', '')

  if (!token) return null

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  })

  if (!session || session.expiresAt < new Date()) {
    if (session) await prisma.session.delete({ where: { token } })
    return null
  }

  return session.user
}

export async function requireAuth(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user) throw new ApiError(401, 'Authentication required')
  if (!user.isActive) throw new ApiError(403, 'Account is disabled')
  return user
}

export async function requireAdmin(request: NextRequest) {
  const user = await requireAuth(request)
  if (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
    throw new ApiError(403, 'Admin access required')
  }
  return user
}

export async function deleteSession(token: string) {
  await prisma.session.deleteMany({ where: { token } })
}

export async function cleanExpiredSessions() {
  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } })
}

// ── API Error class ────────────────────────────────
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// ── Response helpers ───────────────────────────────
export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

export function created<T>(data: T) {
  return NextResponse.json({ success: true, data }, { status: 201 })
}

export function err(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ success: false, error: message, details }, { status })
}

// ── Route wrapper with error handling ──────────────
export function withErrorHandler(
  handler: (req: NextRequest, ctx?: any) => Promise<Response>
) {
  return async (req: NextRequest, ctx?: any) => {
    try {
      return await handler(req, ctx)
    } catch (e) {
      if (e instanceof ApiError) {
        return err(e.message, e.status, e.details)
      }
      console.error('[API Error]', e)
      return err('Internal server error', 500)
    }
  }
}

// ── Validation helpers ─────────────────────────────
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone.replace(/[\s+-]/g, ''))
}

export function validatePincode(pincode: string): boolean {
  return /^[1-9][0-9]{5}$/.test(pincode)
}

// ── Pagination helper ──────────────────────────────
export function getPagination(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') ?? '12')))
  const skip = (page - 1) * limit
  return { page, limit, skip }
}

export function paginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number
) {
  return {
    data,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  }
}

// ── Slug generator ─────────────────────────────────
export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// ── Order number generator ─────────────────────────
export async function generateOrderNumber(): Promise<string> {
  const count = await prisma.order.count()
  const year = new Date().getFullYear()
  return `BV-${year}-${String(count + 1).padStart(5, '0')}`
}

// Export password utilities too
export { hashPassword, verifyPassword }
