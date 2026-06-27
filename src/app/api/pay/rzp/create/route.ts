import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAuth, ApiError } from '@/lib/api'

/**
 * POST /api/pay/rzp/create
 * Creates a Razorpay order for payment initiation
 */
export const POST = withErrorHandler(async (request: NextRequest) => {
  const { orderId } = await request.json()
  if (!orderId) throw new ApiError(400, 'Order ID is required')

  // Get user (optional — guest checkout allowed)
  let userId: number | null = null
  try {
    const user = await requireAuth(request)
    userId = user.id
  } catch { /* guest */ }

  const order = await prisma.order.findUnique({ where: { id: Number(orderId) } })
  if (!order) throw new ApiError(404, 'Order not found')
  if (userId && order.userId !== userId) throw new ApiError(403, 'Access denied')
  if (order.paymentStatus === 'PAID') throw new ApiError(400, 'Order is already paid')

  const keyId     = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET

  if (!keyId || !keySecret) {
    throw new ApiError(500, 'Payment gateway not configured')
  }

  // Create Razorpay order via REST API
  const razorpayOrder = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
    },
    body: JSON.stringify({
      amount: Math.round(order.total * 100), // paise
      currency: 'INR',
      receipt: order.orderNumber,
      notes: {
        orderId: order.id.toString(),
        orderNumber: order.orderNumber,
      },
    }),
  })

  if (!razorpayOrder.ok) {
    const err = await razorpayOrder.json()
    console.error('[Razorpay] Order creation failed:', err)
    throw new ApiError(500, 'Payment initialization failed. Please try again.')
  }

  const razorpayData = await razorpayOrder.json()

  return ok({
    razorpayOrderId: razorpayData.id,
    amount: razorpayData.amount,
    currency: razorpayData.currency,
    keyId,
    orderNumber: order.orderNumber,
    customerName: order.shippingName,
    customerPhone: order.shippingPhone,
    customerEmail: order.guestEmail ?? '',
  })
})
