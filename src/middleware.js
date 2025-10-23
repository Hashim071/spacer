import { NextResponse } from 'next/server';
import { getSession } from './lib/auth';

// ✅ Yeh line add karein
export const runtime = 'nodejs';

export async function middleware(request) {
  const session = await getSession();
  const { pathname } = request.nextUrl;

  if (!session && pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (session && pathname === '/login') {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

// Middleware ko sirf zaroori paths par chalayein
export const config = {
  matcher: ['/admin/:path*', '/login'],
};