import { NextRequest, NextResponse } from 'next/server'

/**
 * Bharat Volt Middleware
 * 
 * Customer journeys are FULLY open — no login required for:
 *   - Browse, cart, wishlist, checkout, orders
 * 
 * Only /admin is protected (single admin account via cookie).
 */

const ADMIN_ROUTES = ['/admin']

// Pages customers should never need (redirect away)
const DEAD_ROUTES = ['/auth/signup', '/auth/register']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Security headers on every response
  const response = NextResponse.next()
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'SAMEORIGIN')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  // CORS preflight for API
  if (pathname.startsWith('/api/') && request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type,Authorization',
        'Access-Control-Max-Age': '86400',
      },
    })
  }

  // Dead routes → redirect home
  if (DEAD_ROUTES.some(r => pathname.startsWith(r))) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Admin routes — check for admin session cookie only
  if (ADMIN_ROUTES.some(r => pathname.startsWith(r)) && !pathname.startsWith('/admin-login')) {
    const sessionToken = request.cookies.get('bv-session')?.value
    if (!sessionToken) {
      return NextResponse.redirect(new URL('/admin-login', request.url))
    }
    // Deep verification will happen inside the layout/pages via Server Components
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icons|images|public|manifest).*)',
  ],
}
