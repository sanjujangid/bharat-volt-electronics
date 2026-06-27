import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAuth, requireAdmin, ApiError } from '@/lib/api'

type Ctx = { params: Promise<{ id: string }> }

export const PATCH = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const { action } = await request.json()

  if (action === 'helpful') {
    // Any user can mark helpful
    const review = await prisma.review.update({
      where: { id },
      data: { helpful: { increment: 1 } },
    })
    return ok(review)
  }

  // Admin actions
  await requireAdmin(request)

  if (action === 'approve') {
    const review = await prisma.review.update({
      where: { id },
      data: { isApproved: true },
    })
    return ok(review)
  }

  if (action === 'reject') {
    const review = await prisma.review.update({
      where: { id },
      data: { isApproved: false },
    })
    return ok(review)
  }

  throw new ApiError(400, 'Invalid action. Use: approve, reject, helpful')
})

export const DELETE = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { id: idStr } = await ctx.params
  const id = Number(idStr)

  let isAdmin = false
  try { await requireAdmin(request); isAdmin = true } catch { /* not admin */ }

  if (!isAdmin) {
    const user = await requireAuth(request)
    const review = await prisma.review.findUnique({ where: { id } })
    if (!review) throw new ApiError(404, 'Review not found')
    if (review.userId !== user.id) throw new ApiError(403, 'Not your review')
  }

  await prisma.review.delete({ where: { id } })
  return ok({ message: 'Review deleted' })
})
