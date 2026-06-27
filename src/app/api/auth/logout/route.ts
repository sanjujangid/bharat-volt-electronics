import { NextRequest } from 'next/server'
import { getSessionUser, deleteSession, ok, err, withErrorHandler } from '@/lib/api'

export const POST = withErrorHandler(async (request: NextRequest) => {
  const token =
    request.cookies.get('bv-session')?.value ??
    request.headers.get('authorization')?.replace('Bearer ', '')

  if (token) await deleteSession(token)

  const response = ok({ message: 'Logged out successfully' })
  response.cookies.set('bv-session', '', { maxAge: 0, path: '/' })
  return response
})
