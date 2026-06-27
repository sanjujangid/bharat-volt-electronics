import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAuth, ApiError } from '@/lib/api'

type Ctx = { params: Promise<{ id: string }> }

export const PUT = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const user = await requireAuth(request)

  const address = await prisma.address.findFirst({ where: { id, userId: user.id } })
  if (!address) throw new ApiError(404, 'Address not found')

  const body = await request.json()

  if (body.isDefault) {
    await prisma.address.updateMany({
      where: { userId: user.id },
      data: { isDefault: false },
    })
  }

  const updated = await prisma.address.update({
    where: { id },
    data: body,
  })

  return ok(updated)
})

export const DELETE = withErrorHandler(async (request: NextRequest, ctx: Ctx) => {
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const user = await requireAuth(request)

  const address = await prisma.address.findFirst({ where: { id, userId: user.id } })
  if (!address) throw new ApiError(404, 'Address not found')

  await prisma.address.delete({ where: { id } })

  // If deleted address was default, set another as default
  if (address.isDefault) {
    const next = await prisma.address.findFirst({ where: { userId: user.id } })
    if (next) {
      await prisma.address.update({ where: { id: next.id }, data: { isDefault: true } })
    }
  }

  return ok({ message: 'Address deleted' })
})
