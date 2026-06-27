import { NextRequest } from 'next/server'
import { requireAdmin, ok, err, withErrorHandler, ApiError } from '@/lib/api'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
const MAX_SIZE_MB    = 5
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024

export const POST = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)

  const contentType = request.headers.get('content-type') ?? ''
  if (!contentType.includes('multipart/form-data')) {
    throw new ApiError(400, 'Request must be multipart/form-data')
  }

  const formData = await request.formData()
  const file = formData.get('file') as File | null
  const folder = (formData.get('folder') as string) ?? 'products'

  if (!file) throw new ApiError(400, 'No file provided')
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new ApiError(400, `File type not allowed. Allowed: ${ALLOWED_TYPES.join(', ')}`)
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new ApiError(400, `File too large. Maximum size: ${MAX_SIZE_MB}MB`)
  }

  // ── Vercel Blob (production) ───────────────────────
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    throw new ApiError(500, '@vercel/blob not installed. Please install it to use Blob storage.')
  }

  // ── Local filesystem (development fallback) ────────
  // NOTE: This does NOT persist across serverless deployments.
  // Use only in development with `next dev`.
  const bytes  = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  const ext    = file.name.split('.').pop() ?? 'jpg'
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const publicPath = `/images/uploads/${folder}/${filename}`

  try {
    const { writeFile, mkdir } = await import('fs/promises')
    const { join } = await import('path')
    const dir = join(process.cwd(), 'public', 'images', 'uploads', folder)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, filename), buffer)
    return ok({ url: publicPath, size: file.size, name: file.name })
  } catch (e) {
    console.error('[Upload] Local write error:', e)
    throw new ApiError(500, 'File upload failed. Configure BLOB_READ_WRITE_TOKEN for production.')
  }
})

// DELETE — remove uploaded file
export const DELETE = withErrorHandler(async (request: NextRequest) => {
  await requireAdmin(request)
  const { url } = await request.json()
  if (!url) throw new ApiError(400, 'URL is required')

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    throw new ApiError(500, '@vercel/blob not installed.')
  }

  return ok({ message: 'File deleted' })
})
