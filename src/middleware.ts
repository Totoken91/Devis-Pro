import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Ne pas protéger la page de mot de passe et son API
  if (pathname === '/password' || pathname === '/api/password') {
    return NextResponse.next()
  }

  // Vérifier le cookie d'authentification du site
  const siteAuth = request.cookies.get('site-auth')
  if (!siteAuth || siteAuth.value !== 'authenticated') {
    return NextResponse.redirect(new URL('/password', request.url))
  }

  // Si authentifié, continuer avec le middleware Supabase
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Toutes les routes sauf :
     * - _next/static (fichiers statiques)
     * - _next/image (optimisation images)
     * - favicon.ico
     * - fichiers publics (png, jpg, svg, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
