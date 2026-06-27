import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAdmin, ApiError } from '@/lib/api'

type Ctx = { params: Promise<{ id: string }> }

export const GET = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  await requireAdmin(request)
  const { id: idStr } = await ctx.params
  const id = Number(idStr)

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true, name: true, email: true, phone: true, role: true,
      isActive: true, emailVerified: true, avatar: true, createdAt: true,
      addresses: true,
      orders: {
        select: { id: true, orderNumber: true, total: true, status: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
      _count: { select: { orders: true, reviews: true, wishlistItems: true } },
    },
  })

  if (!user) throw new ApiError(404, 'User not found')
  return ok(user)
})

export const PATCH = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const admin = await requireAdmin(request)
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const { role, isActive } = await request.json()

  // Super admin guard
  if (role && admin.role !== 'SUPER_ADMIN') {
    throw new ApiError(403, 'Only super admins can change user roles')
  }

  const user = await prisma.user.update({
    where: { id },
    data: {
      ...(role !== undefined && { role }),
      ...(isActive !== undefined && { isActive }),
    },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  })

  return ok(user)
})
