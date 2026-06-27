import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, created, withErrorHandler, requireAdmin, ApiError } from '@/lib/api'

// POST /api/coupons/validate — validate a coupon for a given cart
export const POST = withErrorHandler(async (request: NextRequest) => {
  const { code, subtotal } = await request.json()

  if (!code) throw new ApiError(400, 'Coupon code is required')
  if (!subtotal || subtotal <= 0) throw new ApiError(400, 'Cart subtotal is required')

  const coupon = await prisma.coupon.findUnique({
    where: { code: code.trim().toUpperCase() },
  })

  if (!coupon || !coupon.isActive) {
    throw new ApiError(404, 'Invalid or expired coupon code')
  }

  const now = new Date()
  if (coupon.startsAt > now) {
    throw new ApiError(400, `This coupon is not active yet. It starts on ${coupon.startsAt.toLocaleDateString('en-IN')}`)
  }
  if (coupon.expiresAt && coupon.expiresAt < now) {
    throw new ApiError(400, 'This coupon has expired')
  }
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    throw new ApiError(400, 'This coupon has reached its usage limit')
  }
  if (subtotal < coupon.minOrderAmount) {
    throw new ApiError(400, `Minimum order amount of ₹${coupon.minOrderAmount.toLocaleString('en-IN')} required for this coupon`)
  }

  let discountAmount = 0
  if (coupon.type === 'PERCENTAGE') {
    discountAmount = Math.min(subtotal * coupon.value / 100, coupon.maxDiscount ?? Infinity)
  } else if (coupon.type === 'FLAT') {
    discountAmount = Math.min(coupon.value, subtotal)
  } else if (coupon.type === 'FREE_SHIPPING') {
    discountAmount = subtotal >= 999 ? 0 : 49 // shipping charge
  }

  return ok({
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    discountAmount: Math.round(discountAmount),
    description: coupon.description,
    expiresAt: coupon.expiresAt,
  })
})

export const GET = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const coupons = await prisma.coupon.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return ok(coupons)
})

// Note: PUT /api/coupons — create coupon (admin only)
export { createCoupon as PUT }

async function createCoupon(request: NextRequest) {
  await requireAdmin(request)

  const {
    code, description, type, value, minOrderAmount,
    maxDiscount, usageLimit, isActive, startsAt, expiresAt, categories,
  } = await request.json()

  if (!code?.trim())  throw new ApiError(400, 'Coupon code is required')
  if (!type)          throw new ApiError(400, 'Coupon type is required')
  if (!value || value <= 0) throw new ApiError(400, 'Valid discount value is required')

  const existing = await prisma.coupon.findUnique({ where: { code: code.trim().toUpperCase() } })
  if (existing) throw new ApiError(409, 'A coupon with this code already exists')

  const coupon = await prisma.coupon.create({
    data: {
      code: code.trim().toUpperCase(),
      description,
      type,
      value,
      minOrderAmount: minOrderAmount ?? 0,
      maxDiscount,
      usageLimit,
      isActive: isActive ?? true,
      startsAt: startsAt ? new Date(startsAt) : new Date(),
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      categories: categories ?? [],
    },
  })

  return created(coupon)
}
