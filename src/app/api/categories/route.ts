import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, created, withErrorHandler, requireAdmin, toSlug, ApiError } from '@/lib/api'

export const GET = withErrorHandler(async () => {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    include: {
      _count: { select: { products: { where: { isActive: true, inStock: true } } } },
    },
  })

  return ok(categories.map(c => ({
    ...c,
    productCount: c._count.products,
  })))
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const { name, description, image, icon, metaTitle, metaDesc, sortOrder } =
    await request.json()

  if (!name?.trim()) throw new ApiError(400, 'Category name is required')

  const slug = toSlug(name)
  const existing = await prisma.category.findUnique({ where: { slug } })
  if (existing) throw new ApiError(409, 'Category with this name already exists')

  const category = await prisma.category.create({
    data: {
      name: name.trim(),
      slug,
      description,
      image,
      icon,
      metaTitle,
      metaDesc,
      sortOrder: sortOrder ?? 0,
    },
  })

  return created(category)
})
