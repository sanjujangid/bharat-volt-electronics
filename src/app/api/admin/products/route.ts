import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAdmin, getPagination, paginatedResponse } from '@/lib/api'

/**
 * GET  /api/admin/products — all products including inactive, with full details
 * POST /api/admin/products — bulk operations (activate, deactivate, feature, restock)
 */

export const GET = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const { page, limit, skip } = getPagination(searchParams)
  const search    = searchParams.get('search')
  const category  = searchParams.get('category')
  const status    = searchParams.get('status') // 'active' | 'inactive' | 'out_of_stock'
  const sortBy    = searchParams.get('sortBy') ?? 'createdAt'
  const sortOrder = (searchParams.get('sortOrder') ?? 'desc') as 'asc' | 'desc'

  const where: any = {}
  if (category) where.category = { slug: category }
  if (status === 'active')       where.isActive = true
  if (status === 'inactive')     where.isActive = false
  if (status === 'out_of_stock') where.inStock = false
  if (status === 'low_stock')    where.stockQty = { lte: 5, gt: 0 }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { sku: { contains: search, mode: 'insensitive' } },
      { brand: { contains: search, mode: 'insensitive' } },
    ]
  }

  const orderBy: any =
    sortBy === 'price'      ? { price: sortOrder }
    : sortBy === 'stock'    ? { stockQty: sortOrder }
    : sortBy === 'sales'    ? { salesCount: sortOrder }
    : sortBy === 'views'    ? { viewCount: sortOrder }
    : sortBy === 'name'     ? { name: 'asc' }
    : { createdAt: sortOrder }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        _count: { select: { reviews: true, orderItems: true } },
      },
      orderBy,
      skip, take: limit,
    }),
    prisma.product.count({ where }),
  ])

  return ok(paginatedResponse(products, total, page, limit))
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const { action, productIds, value } = await request.json()

  if (!productIds?.length) {
    return ok({ message: 'No products specified', updated: 0 })
  }

  let updated = 0

  switch (action) {
    case 'activate':
      ({ count: updated } = await prisma.product.updateMany({
        where: { id: { in: productIds } },
        data: { isActive: true },
      }))
      break

    case 'deactivate':
      ({ count: updated } = await prisma.product.updateMany({
        where: { id: { in: productIds } },
        data: { isActive: false },
      }))
      break

    case 'feature':
      ({ count: updated } = await prisma.product.updateMany({
        where: { id: { in: productIds } },
        data: { featured: true },
      }))
      break

    case 'unfeature':
      ({ count: updated } = await prisma.product.updateMany({
        where: { id: { in: productIds } },
        data: { featured: false },
      }))
      break

    case 'mark_in_stock':
      ({ count: updated } = await prisma.product.updateMany({
        where: { id: { in: productIds } },
        data: { inStock: true },
      }))
      break

    case 'mark_out_of_stock':
      ({ count: updated } = await prisma.product.updateMany({
        where: { id: { in: productIds } },
        data: { inStock: false },
      }))
      break

    case 'set_stock_qty':
      if (typeof value !== 'number') break
      for (const id of productIds) {
        await prisma.product.update({
          where: { id },
          data: { stockQty: value, inStock: value > 0 },
        })
        updated++
      }
      break

    case 'apply_discount':
      // value = percentage (e.g., 10 for 10% off)
      if (typeof value !== 'number') break
      for (const id of productIds) {
        const product = await prisma.product.findUnique({ where: { id } })
        if (product) {
          const basePrice = product.originalPrice ?? product.price
          const newPrice = Math.round(basePrice * (1 - value / 100))
          await prisma.product.update({
            where: { id },
            data: { price: newPrice, originalPrice: basePrice },
          })
          updated++
        }
      }
      break

    default:
      return ok({ message: `Unknown action: ${action}`, updated: 0 })
  }

  return ok({ message: `${action}: updated ${updated} product(s)`, updated })
})
