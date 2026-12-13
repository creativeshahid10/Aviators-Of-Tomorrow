import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/** Serves Markdown summary to AI agents requesting Accept: text/markdown on the homepage. */
export function middleware(request: NextRequest) {
  const accept = request.headers.get('accept') || ''
  if (accept.includes('text/markdown') && !accept.includes('text/html')) {
    const url = request.nextUrl.clone()
    url.pathname = '/llms.txt'
    const response = NextResponse.rewrite(url)
    response.headers.set('Content-Type', 'text/markdown; charset=utf-8')
    response.headers.set('Vary', 'Accept')
    return response
  }
  return NextResponse.next()
}

export const config = {
  matcher: '/',
}
