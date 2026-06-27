import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  ok, created, withErrorHandler, requireAuth, requireAdmin,
  getPagination, paginatedResponse, ApiError
} from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const { page, limit, skip } = getPagination(searchParams)

  const productId  = searchParams.get('productId')
  const productSlug = searchParams.get('product')
  const approved   = searchParams.get('approved')
  const rating     = searchParams.get('rating')

  const where: any = {}

  if (productId)   where.productId = productId
  if (productSlug) where.product = { slug: productSlug }
  if (approved !== null) where.isApproved = approved !== 'false'
  else where.isApproved = true // default: only approved
  if (rating)      where.rating = parseInt(rating)

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, avatar: true } },
        product: { select: { id: true, name: true, slug: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip, take: limit,
    }),
    prisma.review.count({ where }),
  ])

  return ok(paginatedResponse(reviews, total, page, limit))
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)
  const { productId, rating, title, body: reviewBody, images } = await request.json()

  if (!productId)                   throw new ApiError(400, 'Product ID is required')
  if (!rating || rating < 1 || rating > 5) throw new ApiError(400, 'Rating must be between 1 and 5')
  if (!reviewBody?.trim())          throw new ApiError(400, 'Review text is required')
  if (reviewBody.trim().length < 20) throw new ApiError(400, 'Review must be at least 20 characters')

  const product = await prisma.product.findUnique({ where: { id: productId } })
  if (!product) throw new ApiError(404, 'Product not found')

  // Check for duplicate
  const existing = await prisma.review.findUnique({
    where: { productId_userId: { productId, userId: user.id } },
  })
  if (existing) throw new ApiError(409, 'You have already reviewed this product')

  // Check if verified purchase
  const hasPurchased = await prisma.orderItem.findFirst({
    where: {
      productId,
      order: { userId: user.id, status: { in: ['DELIVERED', 'SHIPPED'] } },
    },
  })

  const review = await prisma.review.create({
    data: {
      productId,
      userId: user.id,
      rating,
      title: title?.trim() || null,
      body: reviewBody.trim(),
      images: images ?? [],
      isVerified: !!hasPurchased,
      isApproved: false, // requires admin approval
    },
    include: {
      user: { select: { id: true, name: true, avatar: true } },
    },
  })

  return created({ ...review, message: 'Review submitted and pending approval' })
})
