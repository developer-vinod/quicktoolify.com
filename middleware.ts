import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for:
 * 1. 301 Redirects for removed/consolidated tools (Phase 1)
 * 2. SEO keyword-rich URL redirects (Phase 4)
 * 3. Security headers (CSP, HSTS, etc.)
 */

// SEO Keyword-Rich URL Redirects (Phase 4: Alternate URLs → Canonical)
const SEO_REDIRECT_MAP: Record<string, string> = {
  'calculate-my-age': 'age-calculator',
  'age-calculator-online': 'age-calculator',
  'birthday-age-calculator': 'age-calculator',
  'secure-password-generator': 'password-generator',
  'random-password-maker': 'password-generator',
  'strong-password-generator-free': 'password-generator',
  'json-formatter-tool': 'json-formatter',
  'json-beautifier': 'json-formatter',
  'json-validator-formatter': 'json-formatter',
  'free-text-summarizer': 'ai-summarizer',
  'ai-content-summarizer': 'ai-summarizer',
  'document-summarizer-tool': 'ai-summarizer',
  'free-article-writer': 'article-generator',
  'ai-article-generator-tool': 'article-generator',
  'auto-article-writer': 'article-generator',
  'free-image-compressor': 'image-compressor',
  'online-photo-compressor': 'image-compressor',
  'image-size-reducer-tool': 'image-compressor',
  'qr-code-maker': 'qr-code-generator-free',
  'free-qr-code-generator-online': 'qr-code-generator-free',
  'qr-code-creator': 'qr-code-generator-free',
  'barcode-maker-free': 'barcode-generator',
  'online-barcode-creator': 'barcode-generator',
  'ean-barcode-generator-tool': 'barcode-generator',
  'free-resume-builder': 'resume-builder',
  'online-cv-builder': 'resume-builder',
  'resume-generator-free': 'resume-builder',
  'free-color-picker': 'color-picker',
  'hex-color-picker-tool': 'color-picker',
  'online-color-selector': 'color-picker',
  'free-word-counter-tool': 'word-counter',
  'character-counter-online': 'word-counter',
  'text-statistics-tool': 'word-counter',
  'free-unit-converter': 'unit-converter',
  'measurement-converter-tool': 'unit-converter',
  'universal-converter-online': 'unit-converter',
  'free-pdf-compressor-online': 'pdf-compressor',
  'pdf-optimizer-tool': 'pdf-compressor',
  'reduce-pdf-size': 'pdf-compressor',
  'free-image-resizer': 'image-resizer',
  'online-photo-resizer-tool': 'image-resizer',
  'resize-photo-online': 'image-resizer',
  'free-text-to-speech': 'text-to-speech',
  'tts-converter-online': 'text-to-speech',
  'voice-generator-tool': 'text-to-speech',
  'free-plagiarism-checker-tool': 'plagiarism-checker',
  'plagiarism-detector-online': 'plagiarism-checker',
  'copy-detection-checker': 'plagiarism-checker',
  'url-encoder-decoder-tool': 'url-encoder',
  'free-url-encoder': 'url-encoder',
  'online-url-converter': 'url-encoder',
  'free-xml-to-json-converter': 'xml-to-json',
  'xml-json-converter-tool': 'xml-to-json',
  'convert-xml-to-json-online': 'xml-to-json',
  'free-csv-to-json-converter': 'csv-to-json-converter',
  'csv-json-converter-tool': 'csv-to-json-converter',
  'convert-csv-to-json-online': 'csv-to-json-converter',
  'free-base64-encoder-decoder': 'base64-encoder',
  'base64-encoding-tool': 'base64-encoder',
  'online-base64-converter': 'base64-encoder',
  'free-html-minifier': 'html-minifier',
  'html-compressor-tool': 'html-minifier',
  'minify-html-online': 'html-minifier',
  'free-css-formatter': 'css-formatter',
  'css-beautifier-tool': 'css-formatter',
  'format-css-online': 'css-formatter',
  'free-javascript-minifier': 'javascript-minifier',
  'js-compressor-tool': 'javascript-minifier',
  'minify-javascript-online': 'javascript-minifier',
};

// 301 Redirect Map for removed tools (Phase 1: 39 tools consolidated)
const REDIRECT_MAP: Record<string, string> = {
  'countdown-timer-online': 'countdown-timer',
  'qr-code-generator': 'qr-code-generator-free',
  'random-name-picker': 'random-name-generator-free',
  'pdf-to-word-converter': '/category/pdf-tools',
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
  'random-team-generator': 'random-name-generator-free',
  'random-string-generator': 'password-generator',
  'epoch-converter': 'unix-timestamp-converter',
  'audio-fade-effects': 'audio-effects',
  'ip-whois-lookup-advanced': 'ip-whois-lookup',
  'random-address-generator': 'random-name-generator-free',
  'random-color-generator-palette': 'random-color-generator',
  'file-metadata-extractor': 'file-hash-checker',
  'h1-tag-analyzer': 'meta-tag-analyzer',
  'internal-link-analyzer': 'link-extractor',
  'canonical-url-checker': 'url-status-batch-checker',
  'robots-txt-generator': '/category/seo-tools',
  'schema-validator': 'json-formatter',
  'graphql-tester': 'json-formatter',
  'jwt-decoder': 'base64-encoder',
  'schema-generator': 'meta-tag-analyzer',
  'generate-sitemap-online': '/category/seo-tools',
  'favicon-generator': 'image-resizer',
  'image-color-extractor': 'color-palette-extractor',
  'ai-image-generator': 'ai-art-generator',
  'ai-photo-enhancer': 'ai-image-upscaler',
  'grammar-checker-pro': 'grammar-checker',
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
]);

export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase() || '';
  const pathname = request.nextUrl.pathname;

  // Log incoming URLs to Vercel Logs (for debugging 404s)
  if (!pathname.startsWith('/_next') && !pathname.startsWith('/api')) {
    console.log(`[Incoming Request]: ${request.method} ${request.url} from ${request.headers.get('user-agent') || 'unknown'}`);
  }

  if (host === 'quicktoolify.com') {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.hostname = 'www.quicktoolify.com';
    canonicalUrl.protocol = 'https';
    return NextResponse.redirect(canonicalUrl, { status: 308 });
  }

  const isVercelPreviewHost = host.endsWith('.vercel.app');

  // Handle 301 redirects for removed tools and SEO-optimized URLs
  if (pathname.startsWith('/tools/')) {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length >= 2 && parts[0] === 'tools') {
      const toolName = parts[1];
      
      // Check SEO redirect map first (Phase 4)
      let redirectTarget = SEO_REDIRECT_MAP[toolName];
      
      // Fall back to old redirect map (Phase 1)
      if (!redirectTarget) {
        redirectTarget = REDIRECT_MAP[toolName];
      }
      
      if (redirectTarget) {
        const newUrl = new URL(
          redirectTarget.startsWith('/') ? redirectTarget : `/tools/${redirectTarget}`,
          request.url
        );
        newUrl.search = request.nextUrl.search;
        return NextResponse.redirect(newUrl, { status: 301 });
      }

      if (TOOLS_GONE.has(toolName)) {
        // Return 410 Gone only when there is no useful replacement.
        return new NextResponse(
          JSON.stringify({ error: `Tool "${toolName}" has been permanently removed.` }),
          { status: 410, statusText: 'Gone' }
        );
      }
    }
  }

  // Handle API redirects for removed tools
  if (pathname.startsWith('/api/')) {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length >= 2) {
      const toolPart = parts[1];
      const redirectTarget = REDIRECT_MAP[toolPart];
      
      if (
        redirectTarget &&
        !redirectTarget.startsWith('/') &&
        redirectTarget !== toolPart &&
        !TOOLS_GONE.has(toolPart)
      ) {
        const newPath = pathname.replace(`/${toolPart}`, `/${redirectTarget}`);
        const newUrl = new URL(newPath, request.url);
        newUrl.search = request.nextUrl.search;
        return NextResponse.redirect(newUrl, { status: 301 });
      }
    }
  }

  // Continue with security headers
  const response = NextResponse.next();

  if (isVercelPreviewHost) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }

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
