import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler } from '@/lib/api'
import { rateLimit, getClientIp } from '@/lib/middleware'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const ip = getClientIp(request)
  if (!rateLimit(`search:${ip}`, 60, 60_000)) {
    return Response.json({ error: 'Rate limit exceeded' }, { status: 429 })
  }

  const { searchParams } = new URL(request.url)
  const q       = searchParams.get('q')?.trim()
  const limit   = Math.min(20, parseInt(searchParams.get('limit') ?? '10'))
  const suggest = searchParams.get('suggest') === 'true'

  if (!q || q.length < 2) return ok({ products: [], categories: [], suggestions: [] })

  if (suggest) {
    // Fast autocomplete — just names
    const [products, categories] = await Promise.all([
      prisma.product.findMany({
        where: { isActive: true, name: { contains: q, mode: 'insensitive' } },
        select: { name: true, slug: true, images: true, price: true, category: { select: { name: true } } },
        take: 6,
      }),
      prisma.category.findMany({
        where: { isActive: true, name: { contains: q, mode: 'insensitive' } },
        select: { name: true, slug: true, icon: true },
        take: 3,
      }),
    ])
    return ok({ products, categories })
  }

  // Full search
  const [products, categories, total] = await Promise.all([
    prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { brand: { contains: q, mode: 'insensitive' } },
          { tags: { hasSome: [q.toLowerCase()] } },
        ],
      },
      include: { category: { select: { name: true, slug: true } } },
      orderBy: [{ featured: 'desc' }, { salesCount: 'desc' }],
      take: limit,
    }),
    prisma.category.findMany({
      where: { isActive: true, name: { contains: q, mode: 'insensitive' } },
      take: 3,
    }),
    prisma.product.count({
      where: {
        isActive: true,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
        ],
      },
    }),
  ])

  return ok({ products, categories, total, query: q })
})
