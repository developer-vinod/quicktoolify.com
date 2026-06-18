import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for security headers and edge logic
 * - Content Security Policy (CSP)
 * - HSTS (HTTPS Strict Transport Security)
 * - X-Frame-Options
 * - X-Content-Type-Options
 * - Referrer-Policy
 * - Geo-based redirects (optional)
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Content Security Policy (CSP)
  // Allow inline scripts for GA4 + ads, but restrict external sources
  response.headers.set(
    'Content-Security-Policy',
    `
      default-src 'self' https:;
      script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://res.cloudinary.com;
      img-src 'self' data: https: https://res.cloudinary.com;
      style-src 'self' 'unsafe-inline';
      font-src 'self' data:;
      connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://api.cloudinary.com;
      frame-src 'self' https://www.googletagmanager.com;
      object-src 'none';
      base-uri 'self';
      form-action 'self';
    `.replace(/\n/g, ' ')
  );

  // HSTS: Force HTTPS for 1 year + subdomains
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains; preload'
  );

  // Prevent X-Frame (clickjacking)
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');

  // Prevent MIME sniffing
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // Referrer policy for privacy
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Permissions policy (formerly Feature-Policy)
  response.headers.set(
    'Permissions-Policy',
    'geolocation=(), microphone=(), camera=()'
  );

  return response;
}

// Apply middleware to all pages except static assets
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.svg$|.*\\.png$|.*\\.jpg$).*)',
  ],
};
