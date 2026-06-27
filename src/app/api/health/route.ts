import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(_request: NextRequest) {
  const start = Date.now()

  let dbStatus = 'ok'
  let dbLatency = 0

  try {
    const dbStart = Date.now()
    await prisma.$queryRaw`SELECT 1`
    dbLatency = Date.now() - dbStart
  } catch (e) {
    dbStatus = 'error'
  }

  const totalLatency = Date.now() - start

  const health = {
    status: dbStatus === 'ok' ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version ?? '0.1.0',
    environment: process.env.NODE_ENV,
    uptime: Math.floor(process.uptime()),
    checks: {
      database: {
        status: dbStatus,
        latencyMs: dbLatency,
      },
    },
    latencyMs: totalLatency,
  }

  return Response.json(health, {
    status: dbStatus === 'ok' ? 200 : 503,
    headers: {
      'Cache-Control': 'no-cache, no-store',
      'Content-Type': 'application/json',
    },
  })
}
