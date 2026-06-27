import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  ok, created, withErrorHandler, requireAdmin,
  getPagination, paginatedResponse, toSlug, ApiError
} from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const { page, limit, skip } = getPagination(searchParams)

  const category  = searchParams.get('category')
  const search    = searchParams.get('search')
  const featured  = searchParams.get('featured')
  const inStock   = searchParams.get('inStock')
  const minPrice  = parseFloat(searchParams.get('minPrice') ?? '0')
  const maxPrice  = parseFloat(searchParams.get('maxPrice') ?? '10000000')
  const sortBy    = searchParams.get('sortBy') ?? 'createdAt'
  const sortOrder = (searchParams.get('sortOrder') ?? 'desc') as 'asc' | 'desc'
  const brand     = searchParams.get('brand')

  const where: any = { isActive: true }
  if (category)          where.category = { slug: category }
  if (featured === 'true') where.featured = true
  if (inStock === 'true')  where.inStock = true
  if (brand)             where.brand = { contains: brand, mode: 'insensitive' }
  if (minPrice > 0 || maxPrice < 10000000) where.price = { gte: minPrice, lte: maxPrice }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
      { brand: { contains: search, mode: 'insensitive' } },
    ]
  }

  const orderBy: any =
    sortBy === 'price'   ? { price: sortOrder }
    : sortBy === 'popular' ? { salesCount: 'desc' }
    : sortBy === 'name'    ? { name: 'asc' }
    : { createdAt: sortOrder }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy,
      skip,
      take: limit,
    }),
    prisma.product.count({ where }),
  ])

  return ok(paginatedResponse(products, total, page, limit))
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const body = await request.json()
  const { name, description, price, categoryId } = body

  if (!name?.trim())        throw new ApiError(400, 'Product name is required')
  if (!description?.trim()) throw new ApiError(400, 'Description is required')
  if (!price || price <= 0) throw new ApiError(400, 'Valid price is required')
  if (!categoryId)          throw new ApiError(400, 'Category is required')

  const slug = toSlug(name)
  const existing = await prisma.product.findUnique({ where: { slug } })
  const finalSlug = existing ? `${slug}-${Date.now()}` : slug

  const product = await prisma.product.create({
    data: {
      ...body,
      name: name.trim(),
      slug: finalSlug,
      description: description.trim(),
      images: body.images ?? [],
      features: body.features ?? [],
      tags: body.tags ?? [],
      stockQty: body.stockQty ?? 0,
    },
    include: { category: true },
  })

  return created(product)
})
