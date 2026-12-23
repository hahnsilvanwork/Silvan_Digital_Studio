import { NextResponse, type NextRequest } from 'next/server';

/** Supply the URL language to the standalone 404 document, never a query value. */
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  const path = request.nextUrl.pathname;
  headers.set('x-silvan-locale', path === '/en' || path.startsWith('/en/') ? 'en' : 'de');
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/:path*'],
};
