import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  requireAuth, hashPassword, verifyPassword,
  ok, withErrorHandler, ApiError
} from '@/lib/api'

/**
 * POST /api/auth/password
 * Change password for authenticated user
 */
export const POST = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)
  const { currentPassword, newPassword } = await request.json()

  if (!currentPassword) throw new ApiError(400, 'Current password is required')
  if (!newPassword || newPassword.length < 8) {
    throw new ApiError(400, 'New password must be at least 8 characters')
  }
  if (currentPassword === newPassword) {
    throw new ApiError(400, 'New password must be different from current password')
  }

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } })
  if (!dbUser?.passwordHash) throw new ApiError(400, 'Cannot change password for social login accounts')

  const isValid = await verifyPassword(currentPassword, dbUser.passwordHash)
  if (!isValid) throw new ApiError(401, 'Current password is incorrect')

  const newHash = await hashPassword(newPassword)
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: newHash },
  })

  // Invalidate all other sessions
  await prisma.session.deleteMany({
    where: {
      userId: user.id,
      NOT: {
        token: request.cookies.get('bv-session')?.value ?? '',
      },
    },
  })

  return ok({ message: 'Password changed successfully. Other devices have been signed out.' })
})
