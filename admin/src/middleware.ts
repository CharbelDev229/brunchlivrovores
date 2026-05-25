import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ROUTES, PUBLIC_ROUTES, STORAGE_KEYS } from './constants';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignorer les requêtes statiques, API, etc.
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Vérifier la présence d'un token (cookie-based est mieux pour le middleware, mais ici on gère le token dans le localStorage)
  // ⚠️ IMPORTANT : Dans Next.js App Router, le middleware tourne côté Edge (serveur).
  // Il n'a PAS accès au localStorage. 
  // La vraie protection doit se faire côté client ou via des cookies.
  // Pour le moment, on laisse passer et c'est le composant AdminShell (layout) 
  // qui fait la redirection client-side en lisant Redux/localStorage.

  // Si on est sur / et qu'on n'est pas loggé, on peut rediriger vers /dashboard 
  // (qui redirigera vers /login via le layout si nécessaire).
  if (pathname === '/') {
    return NextResponse.redirect(new URL(ROUTES.dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
