import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  hashPassword, createSession, ApiError,
  ok, created, err, withErrorHandler,
  validateEmail
} from '@/lib/api'
import { rateLimit, getClientIp } from '@/lib/middleware'

export const POST = withErrorHandler(async (request: NextRequest) => {
  const ip = getClientIp(request)
  if (!rateLimit(`register:${ip}`, 5, 60_000)) {
    return err('Too many registration attempts. Please try again in a minute.', 429)
  }

  const body = await request.json()
  const { name, email, password, phone } = body

  // Validate
  if (!name?.trim()) throw new ApiError(400, 'Name is required')
  if (!email || !validateEmail(email)) throw new ApiError(400, 'Valid email is required')
  if (!password || password.length < 8) throw new ApiError(400, 'Password must be at least 8 characters')

  // Check existing
  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } })
  if (existing) throw new ApiError(409, 'An account with this email already exists')

  // Create user
  const passwordHash = await hashPassword(password)
  const user = await prisma.user.create({
    data: {
      name: name.trim(),
      email: email.toLowerCase(),
      passwordHash,
      phone: phone?.trim() || null,
    },
    select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
  })

  // Create session
  const { token } = await createSession(
    user.id,
    ip,
    request.headers.get('user-agent') ?? undefined
  )

  const response = created({ user, token })
  response.cookies.set('bv-session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60,
    path: '/',
  })

  return response
})
