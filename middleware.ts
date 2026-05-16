import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const start = Date.now();
  const response = NextResponse.next();
  const duration = Date.now() - start;

  const status = response.status;
  const level = status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info';

  console.log(JSON.stringify({
    level,
    method: request.method,
    url: request.nextUrl.pathname,
    status,
    duration: `${duration}ms`,
    client: request.headers.get('user-agent') || 'unknown',
    timestamp: new Date().toISOString()
  }));

  return response;
}