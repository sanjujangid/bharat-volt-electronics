import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAuth, ApiError } from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)

  const items = await prisma.wishlistItem.findMany({
    where: { userId: user.id },
    include: {
      product: {
        select: {
          id: true, name: true, slug: true, price: true,
          originalPrice: true, images: true, inStock: true,
          badge: true, brand: true,
          category: { select: { name: true, slug: true } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return ok(items)
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)
  const { productId } = await request.json()

  if (!productId) throw new ApiError(400, 'Product ID is required')

  const numProductId = Number(productId)
  
  const product = await prisma.product.findUnique({
    where: { id: numProductId, isActive: true },
  })
  if (!product) throw new ApiError(404, 'Product not found')

  const item = await prisma.wishlistItem.upsert({
    where: { userId_productId: { userId: user.id, productId: numProductId } },
    update: {},
    create: { userId: user.id, productId: numProductId },
    include: {
      product: { select: { id: true, name: true, slug: true, price: true, images: true } },
    },
  })

  return ok(item)
})

export const DELETE = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)
  const { searchParams } = new URL(request.url)
  const productId = searchParams.get('productId')

  if (!productId) throw new ApiError(400, 'Product ID is required')

  await prisma.wishlistItem.deleteMany({
    where: { userId: user.id, productId: Number(productId) },
  })

  return ok({ message: 'Removed from wishlist' })
})
