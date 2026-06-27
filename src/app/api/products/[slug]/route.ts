import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, err, withErrorHandler, requireAdmin, ApiError } from '@/lib/api'

type Ctx = { params: Promise<{ slug: string }> }

export const GET = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { slug } = await ctx.params

  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      reviews: {
        where: { isApproved: true },
        include: { user: { select: { name: true, avatar: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
    },
  })

  if (!product) throw new ApiError(404, 'Product not found')

  // Increment view count (fire and forget)
  prisma.product.update({ where: { slug }, data: { viewCount: { increment: 1 } } }).catch(() => {})

  // Compute avg rating
  const avgRating = product.reviews.length > 0
    ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
    : 0

  return ok({ ...product, avgRating: Math.round(avgRating * 10) / 10 })
})

export const PUT = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  await requireAdmin(request)
  const { slug } = await ctx.params
  const body = await request.json()

  const product = await prisma.product.update({
    where: { slug },
    data: { ...body, updatedAt: new Date() },
    include: { category: true },
  })

  return ok(product)
})

export const PATCH = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  await requireAdmin(request)
  const { slug } = await ctx.params
  const { inStock, stockQty, featured, isActive, price, badge } = await request.json()

  const product = await prisma.product.update({
    where: { slug },
    data: {
      ...(inStock !== undefined && { inStock }),
      ...(stockQty !== undefined && { stockQty }),
      ...(featured !== undefined && { featured }),
      ...(isActive !== undefined && { isActive }),
      ...(price !== undefined && { price }),
      ...(badge !== undefined && { badge }),
    },
  })

  return ok(product)
})

export const DELETE = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  await requireAdmin(request)
  const { slug } = await ctx.params

  // Soft delete
  await prisma.product.update({
    where: { slug },
    data: { isActive: false },
  })

  return ok({ message: 'Product deactivated' })
})
