import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ok, withErrorHandler, requireAdmin } from '@/lib/api'

export const GET = withErrorHandler(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const group = searchParams.get('group')

  const settings = await prisma.setting.findMany({
    where: group ? { group } : undefined,
    orderBy: [{ group: 'asc' }, { key: 'asc' }],
  })

  // Convert to key-value map, parsing JSON where applicable
  const map: Record<string, any> = {}
  for (const s of settings) {
    try {
      map[s.key] = s.type === 'json' ? JSON.parse(s.value)
        : s.type === 'boolean' ? s.value === 'true'
        : s.type === 'number' ? Number(s.value)
        : s.value
    } catch {
      map[s.key] = s.value
    }
  }

  return ok(map)
})

export const PUT = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)
  const settings = await request.json() // { key: value, ... }

  await Promise.all(
    Object.entries(settings).map(([key, value]) => {
      const type = typeof value === 'boolean' ? 'boolean'
        : typeof value === 'number' ? 'number'
        : typeof value === 'object' ? 'json'
        : 'string'

      const strValue = type === 'json' ? JSON.stringify(value) : String(value)

      return prisma.setting.upsert({
        where: { key },
        update: { value: strValue, type },
        create: { key, value: strValue, type },
      })
    })
  )

  return ok({ message: `${Object.keys(settings).length} settings updated` })
})
