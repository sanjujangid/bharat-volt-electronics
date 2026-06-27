import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * Razorpay Webhook Handler
 * POST /api/hooks/rzp
 *
 * Razorpay sends signed events when payment status changes.
 * Configure webhook URL in Razorpay Dashboard → Settings → Webhooks
 */

async function verifyRazorpaySignature(
  body: string,
  signature: string,
  secret: string
): Promise<boolean> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const mac = await crypto.subtle.sign('HMAC', key, encoder.encode(body))
  const expected = Array.from(new Uint8Array(mac))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
  return expected === signature
}

export async function POST(request: NextRequest) {
  const signature = request.headers.get('x-razorpay-signature')
  const secret   = process.env.RAZORPAY_WEBHOOK_SECRET

  if (!secret) {
    console.error('[Razorpay Webhook] RAZORPAY_WEBHOOK_SECRET not configured')
    return new Response('Webhook secret not configured', { status: 500 })
  }

  const rawBody = await request.text()

  if (signature) {
    const isValid = await verifyRazorpaySignature(rawBody, signature, secret)
    if (!isValid) {
      console.warn('[Razorpay Webhook] Invalid signature received')
      return new Response('Invalid signature', { status: 400 })
    }
  }

  let event: any
  try {
    event = JSON.parse(rawBody)
  } catch {
    return new Response('Invalid JSON body', { status: 400 })
  }

  const eventType = event.event
  const payload   = event.payload

  console.log(`[Razorpay Webhook] Event: ${eventType}`)

  try {
    switch (eventType) {
      case 'payment.captured': {
        const payment = payload.payment.entity
        const orderId = payment.notes?.orderId // We store our order ID in notes

        if (orderId) {
          await prisma.order.update({
            where: { id: orderId },
            data: {
              paymentStatus: 'PAID',
              paymentId: payment.id,
              paymentGateway: 'razorpay',
              status: 'CONFIRMED',
              confirmedAt: new Date(),
            },
          })
          await prisma.orderHistory.create({
            data: {
              orderId,
              status: 'CONFIRMED',
              note: `Payment captured via Razorpay. Payment ID: ${payment.id}`,
            },
          })
        }
        break
      }

      case 'payment.failed': {
        const payment = payload.payment.entity
        const orderId = payment.notes?.orderId

        if (orderId) {
          await prisma.order.update({
            where: { id: orderId },
            data: { paymentStatus: 'FAILED' },
          })
        }
        break
      }

      case 'refund.created': {
        const refund    = payload.refund.entity
        const paymentId = refund.payment_id

        const order = await prisma.order.findFirst({
          where: { paymentId },
        })
        if (order) {
          const isFullRefund = refund.amount === order.total * 100 // Razorpay uses paise
          await prisma.order.update({
            where: { id: order.id },
            data: {
              paymentStatus: isFullRefund ? 'REFUNDED' : 'PARTIALLY_REFUNDED',
              status: isFullRefund ? 'REFUNDED' : order.status,
            },
          })
          await prisma.orderHistory.create({
            data: {
              orderId: order.id,
              status: 'REFUNDED',
              note: `Refund of ₹${refund.amount / 100} processed. Refund ID: ${refund.id}`,
            },
          })
        }
        break
      }

      default:
        console.log(`[Razorpay Webhook] Unhandled event: ${eventType}`)
    }
  } catch (err) {
    console.error('[Razorpay Webhook] Handler error:', err)
    return new Response('Handler error', { status: 500 })
  }

  return new Response('OK', { status: 200 })
}
