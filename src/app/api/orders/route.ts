import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  ok, created, withErrorHandler, requireAuth, requireAdmin,
  getPagination, paginatedResponse, generateOrderNumber, ApiError
} from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const { page, limit, skip } = getPagination(searchParams)

  let user
  try { user = await requireAdmin(request) } catch {
    // Not admin — return only own orders
    try { user = await requireAuth(request) } catch {
      throw new ApiError(401, 'Authentication required')
    }

    const where: any = { userId: user.id }
    const status = searchParams.get('status')
    if (status) where.status = status

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          items: {
            include: { product: { select: { id: true, name: true, slug: true, images: true } } },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip, take: limit,
      }),
      prisma.order.count({ where }),
    ])
    return ok(paginatedResponse(orders, total, page, limit))
  }

  // Admin: all orders with filters
  const where: any = {}
  const status     = searchParams.get('status')
  const payment    = searchParams.get('paymentStatus')
  const search     = searchParams.get('search')
  const dateFrom   = searchParams.get('dateFrom')
  const dateTo     = searchParams.get('dateTo')

  if (status)  where.status = status
  if (payment) where.paymentStatus = payment
  if (dateFrom || dateTo) {
    where.createdAt = {}
    if (dateFrom) where.createdAt.gte = new Date(dateFrom)
    if (dateTo)   where.createdAt.lte = new Date(dateTo)
  }
  if (search) {
    where.OR = [
      { orderNumber: { contains: search, mode: 'insensitive' } },
      { shippingName: { contains: search, mode: 'insensitive' } },
      { shippingPhone: { contains: search } },
      { guestEmail: { contains: search, mode: 'insensitive' } },
    ]
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: { include: { product: { select: { name: true, images: true } } } },
      },
      orderBy: { createdAt: 'desc' },
      skip, take: limit,
    }),
    prisma.order.count({ where }),
  ])

  return ok(paginatedResponse(orders, total, page, limit))
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  const body = await request.json()
  const {
    items, paymentMethod, couponCode,
    shippingName, shippingPhone, shippingLine1, shippingLine2,
    shippingCity, shippingState, shippingPincode, shippingCountry,
    notes, guestEmail, guestPhone,
  } = body

  // Basic validation
  if (!items?.length)     throw new ApiError(400, 'Order must contain at least one item')
  if (!paymentMethod)     throw new ApiError(400, 'Payment method is required')
  if (!shippingName)      throw new ApiError(400, 'Shipping name is required')
  if (!shippingPhone)     throw new ApiError(400, 'Shipping phone is required')
  if (!shippingLine1)     throw new ApiError(400, 'Address is required')
  if (!shippingCity)      throw new ApiError(400, 'City is required')
  if (!shippingState)     throw new ApiError(400, 'State is required')
  if (!shippingPincode)   throw new ApiError(400, 'PIN code is required')

  // Get authenticated user if available
  let userId: number | null = null
  try {
    const user = await requireAuth(request)
    userId = user.id
  } catch { /* guest checkout allowed */ }

  if (!userId && !guestEmail) throw new ApiError(400, 'Email is required for guest checkout')

  // Verify products & calculate totals
  const productIds = items.map((i: any) => i.productId)
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, isActive: true },
  })

  if (products.length !== productIds.length) {
    throw new ApiError(400, 'One or more products are unavailable')
  }

  const outOfStock = products.filter(p => !p.inStock)
  if (outOfStock.length > 0) {
    throw new ApiError(400, `Out of stock: ${outOfStock.map(p => p.name).join(', ')}`)
  }

  // Build order items with price snapshot
  const orderItems = items.map((item: any) => {
    const product = products.find(p => p.id === item.productId)!
    return {
      productId: product.id,
      name: product.name,
      image: product.images[0] ?? null,
      quantity: item.quantity,
      price: product.price,
      total: product.price * item.quantity,
    }
  })

  const subtotal = orderItems.reduce((s: number, i: any) => s + i.total, 0)
  const shippingCharge = subtotal >= 999 ? 0 : 49
  const tax = 0 // included in price

  // Coupon validation
  let couponDiscount = 0
  if (couponCode) {
    const coupon = await prisma.coupon.findUnique({
      where: { code: couponCode.toUpperCase(), isActive: true },
    })
    if (coupon) {
      const now = new Date()
      if ((!coupon.startsAt || coupon.startsAt <= now) && (!coupon.expiresAt || coupon.expiresAt >= now)) {
        if (subtotal >= coupon.minOrderAmount) {
          if (!coupon.usageLimit || coupon.usedCount < coupon.usageLimit) {
            couponDiscount = coupon.type === 'PERCENTAGE'
              ? Math.min(subtotal * coupon.value / 100, coupon.maxDiscount ?? Infinity)
              : coupon.type === 'FREE_SHIPPING' ? shippingCharge
              : coupon.value
            // Increment usage
            await prisma.coupon.update({
              where: { code: couponCode.toUpperCase() },
              data: { usedCount: { increment: 1 } },
            })
          }
        }
      }
    }
  }

  const discount = couponDiscount
  const total = subtotal + shippingCharge + tax - discount

  const orderNumber = await generateOrderNumber()

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      guestEmail,
      guestPhone,
      subtotal,
      shippingCharge,
      discount,
      tax,
      total,
      couponCode: couponCode?.toUpperCase() || null,
      couponDiscount: discount,
      paymentMethod,
      notes,
      shippingName,
      shippingPhone,
      shippingLine1,
      shippingLine2,
      shippingCity,
      shippingState,
      shippingPincode,
      shippingCountry: shippingCountry ?? 'India',
      items: { create: orderItems },
      history: {
        create: { status: 'PENDING', note: 'Order placed successfully' },
      },
    },
    include: {
      items: {
        include: { product: { select: { name: true, images: true } } },
      },
      history: true,
    },
  })

  // Decrement stock (best-effort)
  for (const item of orderItems) {
    await prisma.product.update({
      where: { id: item.productId },
      data: {
        stockQty: { decrement: item.quantity },
        salesCount: { increment: item.quantity },
      },
    }).catch(() => {})
  }

  return created(order)
})
