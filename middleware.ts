import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for:
 * 1. 301 Redirects for removed/consolidated tools (Phase 1)
 * 2. Security headers (CSP, HSTS, etc.)
 */

// 301 Redirect Map for removed tools (Phase 1: 39 tools consolidated)
const REDIRECT_MAP: Record<string, string> = {
  'countdown-timer-online': 'countdown-timer',
  'qr-code-generator': 'qr-code-generator-free',
  'random-name-picker': 'random-name-generator',
  'pdf-to-word-converter': 'pdf-to-word',
  'pdf-to-excel-converter': 'pdf-to-excel',
  'pdf-to-image': 'pdf-to-jpg',
  'mp3-cutter-trimmer-online': 'audio-trimmer',
  'csv-to-json-converter-online': 'csv-to-json-converter',
  'csv-excel-converter': 'csv-to-json-converter',
  'text-summarizer-pro': 'ai-summarizer',
  'summary-generator': 'ai-summarizer',
  'video-to-mp3-advanced': 'video-to-mp3',
  'video-to-mp3-converter': 'video-to-mp3',
  'plagiarism-detector-pro': 'plagiarism-checker',
  'number-base-converter': 'unit-converter',
  'random-team-generator': 'random-name-generator',
  'random-string-generator': 'password-generator',
  'epoch-converter': 'unix-timestamp-converter',
  'audio-fade-effects': 'audio-effects',
  'ip-whois-lookup-advanced': 'ip-whois-lookup',
  'random-address-generator': 'random-name-generator',
  'random-color-generator-palette': 'random-color-generator',
  'file-metadata-extractor': 'file-hash-checker',
  'h1-tag-analyzer': 'meta-tag-analyzer',
  'internal-link-analyzer': 'link-extractor',
  'canonical-url-checker': 'url-status-batch-checker',
  'robots-txt-generator': 'schema-generator',
  'schema-validator': 'json-formatter',
  'graphql-tester': 'json-formatter',
  'jwt-decoder': 'base64-encoder',
};

// Tools permanently removed (410 Gone)
const TOOLS_GONE = new Set([
  'processing',
  'result',
  'ai-image-generator',
  'ai-photo-enhancer',
  'ai-landing-copy-generator',
  'screen-recording-tool',
  'video-reverser',
  'schema-generator',
  'generate-sitemap-online'
]);

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Handle 301 redirects for removed tools
  if (pathname.startsWith('/tools/')) {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length >= 2 && parts[0] === 'tools') {
      const toolName = parts[1];
      
      if (TOOLS_GONE.has(toolName)) {
        // Return 410 Gone for permanently removed tools
        return new NextResponse(
          JSON.stringify({ error: `Tool "${toolName}" has been permanently removed.` }),
          { status: 410, statusText: 'Gone' }
        );
      }
      
      const redirectTarget = REDIRECT_MAP[toolName];
      if (redirectTarget) {
        const newUrl = new URL(`/tools/${redirectTarget}`, request.url);
        newUrl.search = request.nextUrl.search;
        return NextResponse.redirect(newUrl, { status: 301 });
      }
    }
  }

  // Handle API redirects for removed tools
  if (pathname.startsWith('/api/')) {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length >= 2) {
      const toolPart = parts[1];
      const redirectTarget = REDIRECT_MAP[toolPart];
      
      if (redirectTarget && redirectTarget !== toolPart && !TOOLS_GONE.has(toolPart)) {
        const newPath = pathname.replace(`/${toolPart}`, `/${redirectTarget}`);
        const newUrl = new URL(newPath, request.url);
        newUrl.search = request.nextUrl.search;
        return NextResponse.redirect(newUrl, { status: 301 });
      }
    }
  }

  // Continue with security headers
  const response = NextResponse.next();

  // Content Security Policy is handled in next.config.mjs to avoid duplicate
  // policy headers and ensure the same script/style sources are permitted.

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
