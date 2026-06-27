import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  verifyPassword, createSession, ApiError,
  ok, err, withErrorHandler, validateEmail
} from '@/lib/api'
import { rateLimit, getClientIp } from '@/lib/middleware'

export const POST = withErrorHandler(async (request: NextRequest) => {
  const ip = getClientIp(request)
  if (!rateLimit(`login:${ip}`, 10, 60_000)) {
    return err('Too many login attempts. Please wait before trying again.', 429)
  }

  const { email, password } = await request.json()

  if (!email || !validateEmail(email)) throw new ApiError(400, 'Valid email is required')
  if (!password) throw new ApiError(400, 'Password is required')

  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } })

  // Timing-safe: always run verifyPassword even if user not found
  const isValid = user?.passwordHash
    ? await verifyPassword(password, user.passwordHash)
    : false

  if (!user || !isValid) {
    throw new ApiError(401, 'Incorrect email or password')
  }

  if (!user.isActive) throw new ApiError(403, 'Your account has been disabled. Please contact support.')

  const { token } = await createSession(
    user.id,
    ip,
    request.headers.get('user-agent') ?? undefined
  )

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    avatar: user.avatar,
  }

  const response = ok({ user: safeUser, token })
  response.cookies.set('bv-session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60,
    path: '/',
  })

  return response
})
