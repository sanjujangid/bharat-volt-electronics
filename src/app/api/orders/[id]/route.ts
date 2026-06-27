import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAuth, requireAdmin, ApiError } from '@/lib/api'

type Ctx = { params: Promise<{ id: string }> }

export const GET = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const user = await requireAuth(request)

  const where: any = { id }
  // Non-admins can only see their own orders
  if (user.role === 'CUSTOMER') where.userId = user.id

  const order = await prisma.order.findFirst({
    where,
    include: {
      items: {
        include: {
          product: {
            select: { id: true, name: true, slug: true, images: true, warranty: true },
          },
        },
      },
      history: { orderBy: { createdAt: 'asc' } },
      user: { select: { id: true, name: true, email: true } },
    },
  })

  if (!order) throw new ApiError(404, 'Order not found')
  return ok(order)
})

export const PATCH = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const body = await request.json()

  let isAdmin = false
  try { await requireAdmin(request); isAdmin = true } catch { /* not admin */ }

  if (isAdmin) {
    // Admin can update status, tracking, payment status
    const {
      status, paymentStatus, paymentId, paymentGateway,
      trackingNumber, trackingUrl, shippingPartner, notes,
    } = body

    const updateData: any = {}
    if (status)          updateData.status = status
    if (paymentStatus)   updateData.paymentStatus = paymentStatus
    if (paymentId)       updateData.paymentId = paymentId
    if (paymentGateway)  updateData.paymentGateway = paymentGateway
    if (trackingNumber)  updateData.trackingNumber = trackingNumber
    if (trackingUrl)     updateData.trackingUrl = trackingUrl
    if (shippingPartner) updateData.shippingPartner = shippingPartner
    if (notes !== undefined) updateData.notes = notes

    // Set timestamps
    if (status === 'CONFIRMED')       updateData.confirmedAt = new Date()
    if (status === 'SHIPPED')         updateData.shippedAt = new Date()
    if (status === 'DELIVERED')       updateData.deliveredAt = new Date()
    if (status === 'CANCELLED')       updateData.cancelledAt = new Date()

    const order = await prisma.order.update({
      where: { id },
      data: updateData,
    })

    // Add history entry
    if (status) {
      await prisma.orderHistory.create({
        data: { orderId: id, status, note: body.note ?? `Status updated to ${status}` },
      })
    }

    return ok(order)
  }

  // Customer can only cancel their own pending order
  const user = await requireAuth(request)
  const order = await prisma.order.findFirst({
    where: { id, userId: user.id },
  })

  if (!order) throw new ApiError(404, 'Order not found')
  if (order.status !== 'PENDING' && order.status !== 'CONFIRMED') {
    throw new ApiError(400, 'Order cannot be cancelled at this stage')
  }
  if (body.action !== 'cancel') throw new ApiError(400, 'Invalid action')

  const updated = await prisma.order.update({
    where: { id },
    data: { status: 'CANCELLED', cancelledAt: new Date() },
  })

  await prisma.orderHistory.create({
    data: { orderId: id, status: 'CANCELLED', note: body.reason ?? 'Cancelled by customer' },
  })

  return ok(updated)
})
