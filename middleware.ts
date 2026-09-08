import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for:
 * 1. 301 Redirects for removed/consolidated tools (Phase 1)
 * 2. SEO keyword-rich URL redirects (Phase 4)
 * 3. Security headers (CSP, HSTS, etc.)
 * 4. Redirect .html URLs to non-.html
 * 5. Redirect non-/tools/ URLs to /tools/ if tool exists
 * 6. Redirect category URLs to /category/[slug]
 * 7. Redirect old subdomains (tools., freetools., blog.) to www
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
  // Additional GSC example redirects
  'compress-image-1776255755631': 'image-compressor',
  'how-to-calculate-emi': 'emi-calculator',
  'fix-grammar-errors-online-free': 'grammar-checker',
  'convert-image-formats-online-free': 'image-converter',
  'free-language-translator-online': 'ai-translator',
  'download-tools': 'youtube-downloader',
  'compress-image-online-free': 'image-compressor',
  'remove-background-online-free': 'image-background-remover',
  'edit-video-online-no-watermark-free': 'video-trimmer',
  'blog-outline-generator': 'ai-blog-outline-generator',
  'bulk-image-resize': 'image-resizer',
  'edit-pdf-online-free-no-signup': 'pdf-editor',
  'broken-link-finder-online-free': 'link-extractor',
  'crop-pdf-pages-online-free': 'pdf-page-remover',
  'convert-gif-to-avif-online-free': 'gif-to-video',
  'convert-fig-to-png-online-free': 'png-to-jpg',
  'analyze-website-seo-score-free': 'seo-analyzer',
  'translate-pdf-document-online-free': 'ai-translator',
  'add-signature-to-pdf': 'pdf-signer',
  'mp4-to-avi-converter': 'video-converter',
  'png-to-avif-converter': 'image-converter',
  'video-to-gif-converter': 'video-to-gif',
  'youtube-downloader': 'youtube-downloader',
  'add-audio-to-video': 'video-editor',
  'convert-visio-to-powerpoint-online': 'file-converter',
  'convert-pdf-to-jpg-online-free': 'pdf-to-jpg',
  'extract-text-from-image-ocr-online': 'image-to-text',
  'free-online-code-editor': 'code-editor',
  'check-plagiarism-online-free-unlimited': 'plagiarism-checker',
  'remove-unwanted-objects-from-photo': 'object-remover',
  'convert-image-to-pdf-online-free': 'image-to-pdf',
  'crop-video-online-free': 'video-cropper',
  'html-validator-online-free': 'html-minifier',
  'file-splitter': 'pdf-splitter',
  'sign-pdf-online-free': 'pdf-signer',
  'image-filters-effects-online-free': 'image-effects',
  'pdf-password-protector': 'pdf-password-remover',
  'css-minifier-online-free': 'css-minifier',
  'change-audio-speed': 'pitch-shifter',
  'text-to-json-converter': 'json-formatter',
  'json-validator': 'json-formatter',
  'audio-fade-in-out': 'audio-fade-effects',
  'merge-videos-online-free': 'video-merger',
  'resize-image-for-social-media': 'image-resizer',
  'add-watermark-to-image-online-free': 'image-watermark',
  'audio-effects': 'audio-effects',
  'ai-resume-builder': 'resume-builder',
  'speech-to-text': 'audio-to-text-converter',
  'css-minifier': 'css-minifier',
  'youtube-thumbnail-downloader': 'youtube-downloader',
  'meta-tag-generator': 'meta-tag-analyzer',
  'pdf-splitter': 'split-pdf',
};

  // 301 Redirect Map for removed tools (Phase 1: 39 tools consolidated)
  // NOTE: Only add tools here that do NOT have a page.tsx file
  // Adding a tool that has page.tsx causes "Redirect Error" in Google Search Console
const REDIRECT_MAP: Record<string, string> = {
  'countdown-timer-online': 'countdown-timer',
  'qr-code-generator': 'qr-code-generator-free',
  'random-name-picker': 'random-name-generator-free',
  'pdf-to-word-converter': '/category/pdf-tools',
  'pdf-to-excel-converter': 'pdf-to-excel',
  'pdf-to-image': 'pdf-to-jpg',
  'mp3-cutter-trimmer-online': 'audio-trimmer',
  'csv-to-json-converter-online': 'csv-to-json-converter',
  // 'csv-excel-converter': removed — page.tsx exists, was causing GSC redirect error
  'text-summarizer-pro': 'ai-summarizer',
  'summary-generator': 'ai-summarizer',
  'video-to-mp3-advanced': 'video-to-mp3',
  'video-to-mp3-converter': 'video-to-mp3',
  'plagiarism-detector-pro': 'plagiarism-checker',
  // 'number-base-converter': removed — page.tsx exists
  // 'random-team-generator': removed — page.tsx exists
  // 'random-string-generator': removed — page.tsx exists
  // 'epoch-converter': removed — page.tsx exists
  // 'audio-fade-effects': removed — page.tsx exists
  'ip-whois-lookup-advanced': 'ip-whois-lookup',
  // 'random-address-generator': removed — page.tsx exists
  // 'random-color-generator-palette': removed — page.tsx exists
  // 'file-metadata-extractor': removed — page.tsx exists
  // 'h1-tag-analyzer': removed — page.tsx exists
  // 'internal-link-analyzer': removed — page.tsx exists
  // 'canonical-url-checker': removed — page.tsx exists
  'robots-txt-generator': '/category/seo-tools',
  // 'schema-validator': removed — page.tsx exists
  // 'graphql-tester': removed — page.tsx exists
  // 'jwt-decoder': removed — page.tsx exists
  // 'schema-generator': removed — page.tsx exists
  'generate-sitemap-online': '/category/seo-tools',
  'favicon-generator': 'image-resizer',
  'image-color-extractor': 'color-palette-extractor',
  // 'ai-image-generator': removed — page.tsx exists
  // 'ai-photo-enhancer': removed — page.tsx exists
  'grammar-checker-pro': 'grammar-checker',
  'crop-pdf-pages-online-free': 'pdf-page-remover',
  'ai-cold-email-writer-free': 'ai-email-writer',
  'convert-heic-to-jpg-online-free': 'heic-to-jpg',
  'css-validator': 'css-formatter',
  'check-youtube-monetization-eligibility': 'youtube-monetization-checker',
  'change-audio-speed-online-free': 'pitch-shifter',
  'png-to-svg-converter': 'png-to-svg',
  'text-tools': '/category/text-tools',
};

// Category redirect map: old category URLs → new /category/[slug]
const CATEGORY_REDIRECT_MAP: Record<string, string> = {
  'ai-tools': 'ai-writer-tools',
  'audio-tools': 'audio-tools',
  'utility-tools': 'converter-tools',
  'file-converter': 'converter-tools',
  'unit-converter': 'converter-tools',
  'image-tools': 'image-tools',
  'seo-tools': 'seo-tools',
  'security-tools': 'web-tools',
  'calculator-tools': 'date-time-tools',
  'developer-tools': 'developer-tools',
  'text-tools': 'text-tools',
  'blog': 'blog',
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

// List of existing tools slugs (to check if a redirect should happen)
const EXISTING_TOOL_SLUGS = new Set([
  'add-watermark-video', 'age-calculator', 'age-calculator-online',
  'ai-art-generator', 'ai-article-rewriter', 'ai-blog-outline-generator',
  'ai-content-generator', 'ai-email-template-generator', 'ai-essay-writer',
  'ai-faq-generator', 'ai-image-upscaler',
  'ai-meta-description-generator',
  'ai-press-release-generator',
  'ai-product-description-writer', 'ai-sales-copy-generator',
  'ai-summarizer', 'angle-unit-converter', 'archive-extractor',
  'article-generator', 'ascii-text-converter', 'attendance-calculator',
  'audio-batch-converter', 'audio-converter', 'audio-effects',
  'audio-fade-effects', 'audio-info-extractor', 'audio-normalizer',
  'audio-splitter', 'audio-to-text-converter', 'audio-to-text-converter-pro',
  'audio-trimmer', 'backlink-checker', 'barcode-generator', 'barcode-reader',
  'base64-encoder', 'base64-file-encoder', 'binary-to-text',
  'blur-face-in-photo', 'blur-image', 'bpm-detector',
  'business-days-calculator', 'canonical-url-checker', 'cdn-checker',
  'character-counter', 'character-limit-checker', 'code-generator',
  'coin-flip', 'color-accessibility-checker', 'color-blind-simulator',
  'color-harmony-generator', 'color-name-finder', 'color-palette-extractor',
  'color-picker', 'color-shades-generator', 'color-space-converter',
  'color-thesaurus', 'column-calculator', 'content-optimizer',
  'contrast-checker', 'countdown-timer', 'countdown-timer-online',
  'css-formatter', 'csv-excel-converter', 'csv-to-json-converter',
  'csv-to-json-converter-online', 'currency-converter', 'data-validator',
  'date-calculator', 'dns-lookup', 'document-merger',
  'duplicate-file-finder', 'email-server-checker',
  'email-server-status-checker', 'epoch-converter', 'epub-pdf-converter',
  'excel-duplicate-remover', 'excel-formula-builder',
  'excel-text-extractor', 'excel-to-json', 'favicon-generator',
  'file-compressor', 'file-hash-checker', 'file-merger',
  'file-metadata-extractor', 'file-size-converter', 'file-splitter',
  'gif-to-video', 'gif-to-video-converter',
  'gradient-generator', 'grammar-checker', 'grammar-checker-pro',
  'graphql-tester', 'h1-tag-analyzer', 'hash-generator', 'heic-to-jpg',
  'hex-to-decimal-converter', 'hex-to-rgb', 'html-minifier',
  'html-to-markdown', 'http-status-checker', 'image-background-remover',
  'image-batch-converter', 'image-color-extractor', 'image-compressor',
  'image-compressor-online', 'image-cropper', 'image-cropper-online',
  'image-info-extractor', 'image-resizer', 'image-resizer-online',
  'image-straightener', 'image-to-base64', 'image-to-pdf',
  'image-to-pdf-converter', 'internal-link-analyzer',
  'ip-whois-lookup', 'ip-whois-lookup-advanced', 'javascript-minifier',
  'jpg-to-png', 'jpg-to-png-converter', 'json-formatter',
  'json-formatter-beautifier', 'json-minifier', 'json-path-extractor',
  'json-to-csv-converter', 'json-to-excel-converter', 'jwt-decoder',
  'jwt-decoder-online', 'keyword-density-checker', 'link-extractor',
  'lorem-ipsum-generator', 'lyric-finder', 'markdown-to-html',
  'markdown-to-json', 'meeting-timezone-finder', 'merge-pdf',
  'meta-description-generator', 'meta-description-writer',
  'meta-tag-analyzer', 'meta-tags-extractor', 'mp3-cutter',
  'mp3-cutter-trimmer-online', 'mp3-cutter-online', 'mp4-converter',
  'mp4-to-gif', 'noise-remover', 'number-base-converter',
  'online-color-picker', 'pitch-shifter', 'pixelate-image',
  'plagiarism-checker', 'plagiarism-checker-advanced',
  'plagiarism-detector-pro', 'png-to-jpg', 'png-to-svg',
  'podcast-editor', 'port-scanner', 'port-scanner-security-check',
  'qr-code-generator', 'qr-code-generator-free', 'qr-code-reader',
  'random-address-generator', 'random-color-generator',
  'random-color-generator-palette', 'random-date-generator',
  'random-email-generator', 'random-emoji-picker',
  'random-name-generator-free', 'random-name-picker',
  'random-number-generator', 'random-quote-generator',
  'random-string-generator', 'random-team-generator',
  'readability-score-checker', 'reading-time-estimator', 'reduce-image-size',
  'remove-background-from-image-free', 'remove-duplicate-lines',
  'remove-empty-rows', 'remove-empty-rows-excel', 'resize-image-online',
  'resize-photo-online', 'resume-builder', 'rgb-to-hex',
  'rgb-to-hex-converter', 'rotate-image', 'rotate-image-online',
  'rotate-pdf', 'rotate-pdf-online', 'roman-numeral-converter',
  'schema-generator', 'schema-validator',
  'serp-preview', 'serp-preview-generator', 'sort-text', 'sort-text-lines',
  'split-pdf', 'split-pdf-online', 'sql-formatter',
  'sql-formatter-beautifier', 'ssl-certificate-checker',
  'ssl-certificate-info', 'style-converter', 'summary-generator',
  'svg-to-png', 'tax-calculator', 'temperature-converter',
  'text-analytics-tool', 'text-case-converter', 'text-diff-checker',
  'text-encryption-tool', 'text-sentiment-analyzer',
  'text-sentiment-analyzer-advanced', 'text-summarizer-pro',
  'text-to-binary-converter', 'text-to-speech', 'text-to-speech-online',
  'time-duration-calculator', 'timezone-converter',
  'timezone-converter-world', 'traceroute-tool', 'transpose-excel-data',
  'unit-converter', 'unit-converter-all-units', 'unix-timestamp-converter',
  'unlock-pdf', 'url-encoder', 'url-encoder-decoder',
  'url-metadata-extractor', 'url-status-batch-checker', 'uuid-generator',
  'uuid-generator-v4', 'video-aspect-ratio-converter',
  'video-compressor', 'video-compressor-online', 'video-duration-reducer',
  'video-metadata-extractor', 'video-speed-changer',
  'video-to-gif', 'video-to-gif-converter', 'video-to-mp3',
  'video-to-mp3-advanced', 'video-to-mp3-converter', 'video-trimmer',
  'video-trimmer-online', 'video-watermark-remover', 'voice-modulator',
  'volume-booster', 'webp-converter', 'webp-to-jpg',
  'website-downtime-checker', 'website-downtime-detector',
  'what-is-my-ip', 'what-is-my-ip-address', 'word-counter',
  'word-counter-online', 'world-clock', 'xml-to-json',
  'xml-to-json-converter', 'xml-validator', 'xml-validator-online',
  'yaml-parser', 'yaml-validator', 'yaml-validator-online',
  'yaml-to-json-converter', 'youtube-downloader', 'youtube-monetization-checker',
  'youtube-tools-hub',
]);

export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase() || '';
  let pathname = request.nextUrl.pathname;

  // Log incoming URLs to Vercel Logs (for debugging 404s)
  if (!pathname.startsWith('/_next') && !pathname.startsWith('/api')) {
    console.log(`[Incoming Request]: ${request.method} ${request.url} from ${request.headers.get('user-agent') || 'unknown'}`);
  }

  // 0. Handle old subdomains (tools., freetools., blog.) and non-www → www
  const isOldSubdomain = host.startsWith('tools.') || host.startsWith('freetools.') || host.startsWith('blog.');
  const isNonWWW = host === 'quicktoolify.com';
  
  if (isOldSubdomain || isNonWWW) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.hostname = 'www.quicktoolify.com';
    canonicalUrl.protocol = 'https';
    return NextResponse.redirect(canonicalUrl, { status: 308 });
  }

  const isVercelPreviewHost = host.endsWith('.vercel.app');

  // 1. Remove .html extension
  if (pathname.endsWith('.html')) {
    const newPathname = pathname.slice(0, -5);
    const newUrl = request.nextUrl.clone();
    newUrl.pathname = newPathname;
    return NextResponse.redirect(newUrl, { status: 301 });
  }

  // 2. Handle old blog paths (e.g., /blog/compress-image-123 → /tools/image-compressor)
  if (pathname.startsWith('/blog/')) {
    const blogSlug = pathname.split('/')[2];
    // Try to extract tool name or redirect to blog homepage
    const redirectTarget = SEO_REDIRECT_MAP[blogSlug];
    if (redirectTarget) {
      const newUrl = new URL(
        redirectTarget.startsWith('/') ? redirectTarget : `/tools/${redirectTarget}`,
        request.url
      );
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl, { status: 301 });
    }
    // If no match, continue to let Next.js handle /blog/[slug]
  }

  // 3. Handle category redirects (e.g., /image-tools → /category/image-tools)
  const categorySlug = pathname.split('/')[1];
  if (CATEGORY_REDIRECT_MAP[categorySlug]) {
    const newPath = `/category/${CATEGORY_REDIRECT_MAP[categorySlug]}`;
    const newUrl = new URL(newPath, request.url);
    newUrl.search = request.nextUrl.search;
    return NextResponse.redirect(newUrl, { status: 301 });
  }

  // 4. Handle tool paths with categories: /[category-slug]/[tool-slug] → /tools/[tool-slug]
  // IMPORTANT: Skip if already under /tools/ to avoid redirect loops
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 2 && parts[0] !== 'tools' && parts[0] !== 'category' && parts[0] !== 'blog' && parts[0] !== 'api') {
    const [cat, tool] = parts;
    // Check if second part is a valid tool slug
    if (EXISTING_TOOL_SLUGS.has(tool)) {
      const newUrl = new URL(`/tools/${tool}`, request.url);
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl, { status: 301 });
    }
    // Check if tool is in redirect maps
    const redirectTarget = SEO_REDIRECT_MAP[tool] || REDIRECT_MAP[tool];
    if (redirectTarget) {
      const newUrl = new URL(
        redirectTarget.startsWith('/') ? redirectTarget : `/tools/${redirectTarget}`,
        request.url
      );
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl, { status: 301 });
    }
  }

  // 5. Handle non-/tools/ URLs that are existing tools
  if (
    !pathname.startsWith('/tools/') &&
    !pathname.startsWith('/category/') &&
    !pathname.startsWith('/blog') &&   // covers /blog AND /blog/[slug]
    !pathname.startsWith('/api/') &&
    !pathname.startsWith('/_next/') &&
    !pathname.startsWith('/cookie-policy') &&
    !pathname.startsWith('/youtube-tools-hub') &&
    !pathname.startsWith('/sitemap') &&
    !pathname.startsWith('/rss') &&
    pathname !== '/' &&
    pathname !== '/about' &&
    pathname !== '/contact' &&
    pathname !== '/privacy' &&
    pathname !== '/terms' &&
    pathname !== '/disclaimer' &&
    pathname !== '/faq' &&
    pathname !== '/search' &&
    pathname !== '/sitemap-page' &&
    pathname !== '/qt-controller'
  ) {
    const slug = pathname.split('/')[1];
    // Check if slug is in redirect maps first
    let redirectTarget = SEO_REDIRECT_MAP[slug] || REDIRECT_MAP[slug];
    if (redirectTarget) {
      const newUrl = new URL(
        redirectTarget.startsWith('/') ? redirectTarget : `/tools/${redirectTarget}`,
        request.url
      );
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl, { status: 301 });
    }
    // Check if slug is an existing tool
    if (EXISTING_TOOL_SLUGS.has(slug)) {
      const newUrl = new URL(`/tools/${slug}`, request.url);
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl, { status: 301 });
    }
  }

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

  // ── CPM Quality Filter ────────────────────────────────────────────────────
  // Blocks countries where AdSense CPM < $0.15 OR confirmed bot traffic.
  //
  // KEPT (real users, even if low CPM):
  //   IN (India $0.40), PK (Pakistan $0.25), BD (Bangladesh $0.20),
  //   PH (Philippines $0.50), ID (Indonesia $0.45), MY (Malaysia $0.60),
  //   NG (Nigeria), EG (Egypt), ZA (South Africa $0.45)
  //
  // BLOCKED: Bot farms + near-zero CPM + Google Ads not served
  //
  // Enable/disable via BLOCK_TIER3_ADS=true in Vercel env vars
  if (process.env.BLOCK_TIER3_ADS === 'true') {
    const isAdPage = pathname === '/' ||
      pathname.startsWith('/tools/') ||
      pathname.startsWith('/category/')

    if (isAdPage) {
      const country = (
        (request as any).geo?.country ||
        request.headers.get('x-vercel-ip-country') ||
        request.headers.get('cf-ipcountry') ||
        ''
      ).toUpperCase()

      const LOW_CPM_BLOCKED = new Set([
        // ── Confirmed bot/zero-value on quicktoolify (from AdSense reports) ──
        'SG', // Singapore — 103 views, $0.00, datacenter/hosting bots
        'VN', // Vietnam   — 56 views,  $0.00, bot traffic
        'CN', // China     — Google Ads blocked by GFW = always $0

        // ── Sanctioned countries — Google never serves ads here ──
        'CU', 'KP', 'IR', 'SY',

        // ── Africa: ultra-low CPM < $0.08, no advertiser ecosystem ──
        'KE', 'GH', 'TZ', 'UG', 'ET', 'SD', 'SS', 'SO', 'ER',
        'CD', 'CG', 'CF', 'TD', 'ML', 'NE', 'BF', 'MR',
        'GN', 'GW', 'SL', 'LR', 'CI', 'TG', 'BJ', 'GM', 'CV',
        'MZ', 'MW', 'ZW', 'ZM', 'AO', 'BI', 'RW', 'MG', 'KM',
        'DJ', 'ST', 'LS', 'SZ', 'MR',

        // ── Asia: bot-heavy + near-zero CPM ──
        'MM', // Myanmar
        'KH', // Cambodia
        'LA', // Laos
        'NP', // Nepal
        'MN', // Mongolia
        'TL', // Timor-Leste

        // ── Central Asia: near-zero advertiser spend ──
        'AF', 'TJ', 'TM', 'KG', 'UZ',

        // ── Middle East: low/no advertiser spend for tools niche ──
        'YE', 'IQ', 'LY',
      ])

      if (country && LOW_CPM_BLOCKED.has(country)) {
        const res = NextResponse.next()
        res.headers.set('X-Low-Value-Traffic', '1')
        return res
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
