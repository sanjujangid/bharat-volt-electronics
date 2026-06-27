import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAdmin, getPagination, paginatedResponse } from '@/lib/api'
import { sendShipmentNotification } from '@/lib/email'

/**
 * GET  /api/admin/orders — all orders with rich filters
 * POST /api/admin/orders — bulk status update
 */

export const GET = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const { page, limit, skip } = getPagination(searchParams)

  const status        = searchParams.get('status')
  const paymentStatus = searchParams.get('paymentStatus')
  const paymentMethod = searchParams.get('paymentMethod')
  const search        = searchParams.get('search')
  const dateFrom      = searchParams.get('dateFrom')
  const dateTo        = searchParams.get('dateTo')
  const minTotal      = parseFloat(searchParams.get('minTotal') ?? '0')
  const maxTotal      = parseFloat(searchParams.get('maxTotal') ?? '10000000')
  const sortBy        = searchParams.get('sortBy') ?? 'createdAt'
  const sortOrder     = (searchParams.get('sortOrder') ?? 'desc') as 'asc' | 'desc'

  const where: any = {}
  if (status)        where.status = status
  if (paymentStatus) where.paymentStatus = paymentStatus
  if (paymentMethod) where.paymentMethod = paymentMethod
  if (minTotal > 0 || maxTotal < 10000000) where.total = { gte: minTotal, lte: maxTotal }
  if (dateFrom || dateTo) {
    where.createdAt = {}
    if (dateFrom) where.createdAt.gte = new Date(dateFrom)
    if (dateTo)   where.createdAt.lte = new Date(new Date(dateTo).setHours(23, 59, 59, 999))
  }
  if (search) {
    where.OR = [
      { orderNumber: { contains: search, mode: 'insensitive' } },
      { shippingName: { contains: search, mode: 'insensitive' } },
      { shippingPhone: { contains: search } },
      { guestEmail: { contains: search, mode: 'insensitive' } },
      { paymentId: { contains: search } },
    ]
  }

  const orderBy: any =
    sortBy === 'total'   ? { total: sortOrder }
    : { createdAt: sortOrder }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: {
          include: {
            product: { select: { id: true, name: true, slug: true, images: true } },
          },
        },
        history: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy,
      skip, take: limit,
    }),
    prisma.order.count({ where }),
  ])

  return ok(paginatedResponse(orders, total, page, limit))
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const { action, orderIds, data } = await request.json()

  if (!orderIds?.length) return ok({ message: 'No orders specified', updated: 0 })

  let updated = 0

  if (action === 'bulk_status') {
    const { status, note } = data ?? {}
    if (!status) return ok({ message: 'Status required', updated: 0 })

    const updateData: any = { status }
    if (status === 'CONFIRMED')       updateData.confirmedAt = new Date()
    if (status === 'SHIPPED')         updateData.shippedAt = new Date()
    if (status === 'DELIVERED')       updateData.deliveredAt = new Date()
    if (status === 'CANCELLED')       updateData.cancelledAt = new Date()

    for (const orderId of orderIds) {
      await prisma.order.update({ where: { id: Number(orderId) }, data: updateData })
      await prisma.orderHistory.create({
        data: { orderId, status, note: note ?? `Bulk status update to ${status}` },
      })

      // Send shipment notification email
      if (status === 'SHIPPED' && data?.trackingNumber) {
        const order = await prisma.order.findUnique({
          where: { id: orderId },
          include: { user: true },
        })
        if (order) {
          const email = order.user?.email ?? order.guestEmail
          if (email) {
            await sendShipmentNotification({
              to: email,
              name: order.shippingName,
              orderNumber: order.orderNumber,
              orderId: order.id.toString(),
              trackingNumber: data.trackingNumber,
              trackingUrl: data.trackingUrl,
              shippingPartner: data.shippingPartner ?? 'Our Delivery Partner',
            }).catch(() => {})
          }
        }
        // Save tracking info
        await prisma.order.update({
          where: { id: orderId },
          data: {
            trackingNumber: data.trackingNumber,
            trackingUrl: data.trackingUrl,
            shippingPartner: data.shippingPartner,
          },
        })
      }
      updated++
    }
  }

  return ok({ message: `Updated ${updated} order(s)`, updated })
})
