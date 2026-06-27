import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, ApiError } from '@/lib/api'
import { sendOrderConfirmation } from '@/lib/email'

/**
 * POST /api/pay/rzp/verify
 * Verifies Razorpay payment signature after successful payment
 */
export const POST = withErrorHandler(async (request: NextRequest) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId } = await request.json()

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !orderId) {
    throw new ApiError(400, 'Missing payment verification parameters')
  }

  const secret = process.env.RAZORPAY_KEY_SECRET
  if (!secret) throw new ApiError(500, 'Payment gateway not configured')

  // Verify HMAC signature
  const body    = `${razorpayOrderId}|${razorpayPaymentId}`
  const encoder = new TextEncoder()
  const key     = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const mac      = await crypto.subtle.sign('HMAC', key, encoder.encode(body))
  const expected = Array.from(new Uint8Array(mac))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')

  if (expected !== razorpaySignature) {
    throw new ApiError(400, 'Payment verification failed — invalid signature')
  }

  // Update order
  const order = await prisma.order.update({
    where: { id: Number(orderId) },
    data: {
      paymentStatus: 'PAID',
      paymentId: razorpayPaymentId,
      paymentGateway: 'razorpay',
      status: 'CONFIRMED',
      confirmedAt: new Date(),
    },
    include: {
      items: {
        include: {
          product: { select: { name: true } },
        },
      },
      user: true,
    },
  })

  await prisma.orderHistory.create({
    data: {
      orderId,
      status: 'CONFIRMED',
      note: `Payment verified. Razorpay Payment ID: ${razorpayPaymentId}`,
    },
  })

  // Send confirmation email (fire and forget)
  const email = order.user?.email ?? order.guestEmail
  if (email) {
    const estDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
      .toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

    sendOrderConfirmation({
      to: email,
      name: order.shippingName,
      orderNumber: order.orderNumber,
      orderId: order.id.toString(),
      items: order.items.map(i => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
      subtotal: order.subtotal,
      shippingCharge: order.shippingCharge,
      discount: order.discount,
      total: order.total,
      estimatedDelivery: estDelivery,
    }).catch(() => {})
  }

  return ok({
    message: 'Payment verified successfully',
    orderNumber: order.orderNumber,
    orderId: order.id,
  })
})
