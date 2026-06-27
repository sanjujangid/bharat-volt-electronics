import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAdmin, ApiError } from '@/lib/api'

type Ctx = { params: Promise<{ slug: string }> }

export const GET = withErrorHandler(async (_req: NextRequest, ctx: Ctx) => {
  const { slug } = await ctx.params

  const category = await prisma.category.findUnique({
    where: { slug, isActive: true },
    include: {
      products: {
        where: { isActive: true },
        orderBy: [{ featured: 'desc' }, { salesCount: 'desc' }],
        take: 20,
        select: {
          id: true, name: true, slug: true, price: true,
          originalPrice: true, images: true, inStock: true,
          featured: true, badge: true, brand: true,
        },
      },
      _count: { select: { products: { where: { isActive: true } } } },
    },
  })

  if (!category) throw new ApiError(404, 'Category not found')
  return ok(category)
})

export const PUT = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  await requireAdmin(request)
  const { slug } = await ctx.params
  const body = await request.json()

  const category = await prisma.category.update({
    where: { slug },
    data: body,
  })

  return ok(category)
})

export const DELETE = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  await requireAdmin(request)
  const { slug } = await ctx.params

  // Check for products
  const count = await prisma.product.count({ where: { category: { slug } } })
  if (count > 0) throw new ApiError(400, `Cannot delete category with ${count} products. Move or delete products first.`)

  await prisma.category.update({ where: { slug }, data: { isActive: false } })
  return ok({ message: 'Category deactivated' })
})
