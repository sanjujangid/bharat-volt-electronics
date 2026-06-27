import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, ApiError, validateEmail } from '@/lib/api'
import { rateLimit, getClientIp } from '@/lib/middleware'

export const POST = withErrorHandler(async (request: NextRequest) => {
  const ip = getClientIp(request)
  if (!rateLimit(`newsletter:${ip}`, 5, 60_000)) {
    return Response.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { email, name, source } = await request.json()

  if (!email || !validateEmail(email)) throw new ApiError(400, 'Valid email address is required')

  const existing = await prisma.newsletter.findUnique({ where: { email: email.toLowerCase() } })

  if (existing?.isActive) {
    return ok({ message: 'You are already subscribed!' })
  }

  if (existing && !existing.isActive) {
    // Re-subscribe
    await prisma.newsletter.update({
      where: { email: email.toLowerCase() },
      data: { isActive: true, unsubscribedAt: null, name: name?.trim() || existing.name },
    })
    return ok({ message: 'Welcome back! You have been re-subscribed.' })
  }

  await prisma.newsletter.create({
    data: {
      email: email.toLowerCase(),
      name: name?.trim() || null,
      source: source || 'website',
    },
  })

  return ok({ message: 'Thank you for subscribing! Check your inbox for a welcome offer.' })
})

export const DELETE = withErrorHandler(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const email = searchParams.get('email')
  const token = searchParams.get('token') // unsubscribe token (simple: email hash)

  if (!email) throw new ApiError(400, 'Email is required')

  await prisma.newsletter.updateMany({
    where: { email: email.toLowerCase() },
    data: { isActive: false, unsubscribedAt: new Date() },
  })

  return ok({ message: 'You have been unsubscribed successfully.' })
})
