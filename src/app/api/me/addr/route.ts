import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, created, withErrorHandler, requireAuth, ApiError, validatePhone, validatePincode } from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)

  const addresses = await prisma.address.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
  })

  return ok(addresses)
})

export const POST = withErrorHandler(async (request: NextRequest) => {
  const user = await requireAuth(request)
  const { label, name, phone, line1, line2, landmark, city, state, pincode, isDefault } = await request.json()

  if (!name?.trim())    throw new ApiError(400, 'Name is required')
  if (!phone || !validatePhone(phone)) throw new ApiError(400, 'Valid 10-digit phone number is required')
  if (!line1?.trim())   throw new ApiError(400, 'Address line 1 is required')
  if (!city?.trim())    throw new ApiError(400, 'City is required')
  if (!state?.trim())   throw new ApiError(400, 'State is required')
  if (!pincode || !validatePincode(pincode)) throw new ApiError(400, 'Valid 6-digit PIN code is required')

  // If setting as default, clear others
  if (isDefault) {
    await prisma.address.updateMany({
      where: { userId: user.id },
      data: { isDefault: false },
    })
  }

  // First address is always default
  const count = await prisma.address.count({ where: { userId: user.id } })

  const address = await prisma.address.create({
    data: {
      userId: user.id,
      label: label ?? 'Home',
      name: name.trim(),
      phone: phone.replace(/\s/g, ''),
      line1: line1.trim(),
      line2: line2?.trim() || null,
      landmark: landmark?.trim() || null,
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      isDefault: isDefault || count === 0,
    },
  })

  return created(address)
})
