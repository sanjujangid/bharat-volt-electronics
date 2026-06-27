import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAdmin } from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const period = searchParams.get('period') ?? '30' // days

  const daysAgo = parseInt(period)
  const since = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000)
  const prevSince = new Date(since.getTime() - daysAgo * 24 * 60 * 60 * 1000)

  const [
    // Current period
    totalRevenue,
    totalOrders,
    newUsers,
    newProducts,
    // Previous period for comparison
    prevRevenue,
    prevOrders,
    prevUsers,
    // Status breakdown
    ordersByStatus,
    // Payment breakdown
    ordersByPayment,
    // Top products
    topProducts,
    // Revenue by day (last 14 days)
    recentOrders,
    // Low stock
    lowStock,
    // Recent signups
    recentUsers,
    // Overview totals
    totalUsers,
    totalProductsActive,
    pendingReviews,
  ] = await Promise.all([
    // Revenue (paid orders)
    prisma.order.aggregate({
      where: { paymentStatus: 'PAID', createdAt: { gte: since } },
      _sum: { total: true },
      _count: true,
    }),
    prisma.order.count({ where: { createdAt: { gte: since } } }),
    prisma.user.count({ where: { createdAt: { gte: since } } }),
    prisma.product.count({ where: { createdAt: { gte: since } } }),

    // Prev period
    prisma.order.aggregate({
      where: { paymentStatus: 'PAID', createdAt: { gte: prevSince, lt: since } },
      _sum: { total: true },
    }),
    prisma.order.count({ where: { createdAt: { gte: prevSince, lt: since } } }),
    prisma.user.count({ where: { createdAt: { gte: prevSince, lt: since } } }),

    // Breakdowns
    prisma.order.groupBy({
      by: ['status'],
      _count: true,
      where: { createdAt: { gte: since } },
    }),
    prisma.order.groupBy({
      by: ['paymentMethod'],
      _count: true,
      _sum: { total: true },
      where: { createdAt: { gte: since } },
    }),

    // Top selling products
    prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true, total: true },
      _count: true,
      where: { order: { createdAt: { gte: since } } },
      orderBy: { _sum: { total: 'desc' } },
      take: 5,
    }),

    // Recent orders
    prisma.order.findMany({
      where: { createdAt: { gte: since } },
      select: {
        id: true, orderNumber: true, total: true, status: true,
        paymentStatus: true, createdAt: true,
        shippingName: true,
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),

    // Low stock products
    prisma.product.findMany({
      where: { isActive: true, inStock: true, stockQty: { lte: 5 } },
      select: { id: true, name: true, slug: true, stockQty: true, images: true },
      orderBy: { stockQty: 'asc' },
      take: 10,
    }),

    // Recent signups
    prisma.user.findMany({
      select: { id: true, name: true, email: true, createdAt: true, role: true },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),

    prisma.user.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.review.count({ where: { isApproved: false } }),
  ])

  // Enrich top products with names
  const topProductIds = topProducts.map(t => t.productId)
  const topProductDetails = await prisma.product.findMany({
    where: { id: { in: topProductIds } },
    select: { id: true, name: true, slug: true, images: true, price: true },
  })

  const enrichedTopProducts = topProducts.map(t => ({
    ...t,
    product: topProductDetails.find(p => p.id === t.productId),
  }))

  // Growth calculations
  const pct = (curr: number, prev: number) =>
    prev === 0 ? (curr > 0 ? 100 : 0) : Math.round(((curr - prev) / prev) * 100)

  const currRevenue = totalRevenue._sum.total ?? 0
  const prevRev = prevRevenue._sum.total ?? 0

  return ok({
    overview: {
      totalUsers,
      totalProductsActive,
      pendingReviews,
    },
    period: {
      days: daysAgo,
      revenue: {
        current: Math.round(currRevenue),
        previous: Math.round(prevRev),
        growth: pct(currRevenue, prevRev),
      },
      orders: {
        current: totalOrders,
        previous: prevOrders,
        growth: pct(totalOrders, prevOrders),
      },
      newUsers: {
        current: newUsers,
        previous: prevUsers,
        growth: pct(newUsers, prevUsers),
      },
      newProducts,
    },
    ordersByStatus,
    ordersByPayment,
    topProducts: enrichedTopProducts,
    recentOrders,
    lowStock,
    recentUsers,
  })
})
