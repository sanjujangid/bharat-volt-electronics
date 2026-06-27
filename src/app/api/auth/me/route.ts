import { NextRequest } from 'next/server'
import { getSessionUser, ok, err, withErrorHandler } from '@/lib/api'
import { prisma } from '@/lib/prisma'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const user = await getSessionUser(request)
  if (!user) return err('Not authenticated', 401)

  const fullUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      id: true, name: true, email: true, phone: true,
      role: true, avatar: true, emailVerified: true,
      createdAt: true,
      addresses: {
        orderBy: { isDefault: 'desc' },
        take: 5,
      },
      _count: {
        select: { orders: true, reviews: true, wishlistItems: true },
      },
    },
  })

  return ok(fullUser)
})

export const PATCH = withErrorHandler(async (request: NextRequest) => {
  const user = await getSessionUser(request)
  if (!user) return err('Not authenticated', 401)

  const { name, phone, avatar } = await request.json()

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(name?.trim() && { name: name.trim() }),
      ...(phone !== undefined && { phone: phone?.trim() || null }),
      ...(avatar !== undefined && { avatar }),
    },
    select: { id: true, name: true, email: true, phone: true, role: true, avatar: true },
  })

  return ok(updated)
})
