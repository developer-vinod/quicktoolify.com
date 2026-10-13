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
  // 'age-calculator-online' → has page.tsx folder + in sitemap → removed to fix GSC Redirect Error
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
  // Additional GSC example redirects — all targets verified to have existing folders
  'compress-image-1776255755631': 'image-compressor',
  'how-to-calculate-emi': 'tax-calculator',
  'fix-grammar-errors-online-free': 'grammar-checker',
  'convert-image-formats-online-free': 'image-compressor',
  'free-language-translator-online': 'word-counter',
  'download-tools': 'youtube-downloader',
  'compress-image-online-free': 'image-compressor',
  'remove-background-online-free': 'image-background-remover',
  'edit-video-online-no-watermark-free': 'video-trimmer',
  'blog-outline-generator': 'ai-blog-outline-generator',
  'bulk-image-resize': 'image-resizer',
  'edit-pdf-online-free-no-signup': 'pdf-compressor',
  'broken-link-finder-online-free': 'link-extractor',
  'crop-pdf-pages-online-free': 'pdf-page-remover',
  'convert-gif-to-avif-online-free': 'gif-to-video-converter',
  'convert-fig-to-png-online-free': 'png-to-jpg',
  'analyze-website-seo-score-free': 'meta-tag-analyzer',
  'translate-pdf-document-online-free': 'word-counter',
  'add-signature-to-pdf': 'pdf-watermark',
  'mp4-to-avi-converter': 'mp4-converter',
  'png-to-avif-converter': 'png-to-jpg',
  'video-to-gif-converter': 'video-to-gif',
  // 'youtube-downloader' → self-redirect (target = source) → removed to fix GSC Redirect Error
  'add-audio-to-video': 'video-to-mp3',
  'convert-visio-to-powerpoint-online': 'pdf-to-excel',
  'convert-pdf-to-jpg-online-free': 'pdf-to-jpg',
  'extract-text-from-image-ocr-online': 'image-info-extractor',
  'free-online-code-editor': 'json-formatter',
  'check-plagiarism-online-free-unlimited': 'plagiarism-checker',
  'remove-unwanted-objects-from-photo': 'image-background-remover',
  'convert-image-to-pdf-online-free': 'image-to-pdf',
  'crop-video-online-free': 'video-trimmer',
  'html-validator-online-free': 'html-minifier',
  // 'file-splitter' → self-redirect (target = source) → removed to fix GSC Redirect Error
  'sign-pdf-online-free': 'pdf-watermark',
  'image-filters-effects-online-free': 'blur-image',
  'pdf-password-protector': 'unlock-pdf',
  'css-minifier-online-free': 'css-formatter',
  'change-audio-speed': 'pitch-shifter',
  'text-to-json-converter': 'json-formatter',
  'json-validator': 'json-formatter',
  'audio-fade-in-out': 'audio-fade-effects',
  'merge-videos-online-free': 'video-trimmer',
  'resize-image-for-social-media': 'image-resizer',
  'add-watermark-to-image-online-free': 'blur-image',
  // 'audio-effects' → self-redirect (target = source) → removed to fix GSC Redirect Error
  'ai-resume-builder': 'resume-builder',
  'speech-to-text': 'audio-to-text-converter',
  'css-minifier': 'css-formatter',
  'youtube-thumbnail-downloader': 'youtube-downloader',
  'meta-tag-generator': 'meta-tag-analyzer',
  'pdf-splitter': 'split-pdf',
};

  // 301 Redirect Map for removed tools (Phase 1 — consolidated)
  // ⚠️ CRITICAL RULE: NEVER add a slug here if app/tools/[slug]/page.tsx exists.
  // Doing so causes "Redirect Error" in Google Search Console because middleware
  // fires before Next.js routing, creating a conflict Google reports as an error.
const REDIRECT_MAP: Record<string, string> = {
  // ── These slugs have NO folder — safe to redirect ──
  'qr-code-generator': 'qr-code-generator-free',
  'random-name-picker': 'random-name-generator-free',
  // 'robots-txt-generator'   → has page.tsx + in sitemap → removed, fix GSC Redirect Error
  // 'generate-sitemap-online' → has page.tsx + in sitemap → removed, fix GSC Redirect Error
  'grammar-checker-pro': 'grammar-checker',
  'crop-pdf-pages-online-free': 'pdf-page-remover',
  'ai-cold-email-writer-free': 'ai-email-template-generator',
  'convert-heic-to-jpg-online-free': 'heic-to-jpg',
  'css-validator': 'css-formatter',
  'check-youtube-monetization-eligibility': 'youtube-monetization-checker',
  'change-audio-speed-online-free': 'pitch-shifter',
  'text-tools': '/category/text-tools',

  // ── REMOVED: these had folders → were causing GSC "Redirect Error" ──
  // 'robots-txt-generator'   → has folder + in sitemap → removed from REDIRECT_MAP
  // 'generate-sitemap-online' → has folder + in sitemap → removed from REDIRECT_MAP
  // 'countdown-timer-online' → has folder → removed from REDIRECT_MAP
  // 'pdf-to-word-converter'  → has folder → removed from REDIRECT_MAP
  // 'pdf-to-excel-converter' → has folder → removed from REDIRECT_MAP
  // 'pdf-to-image'           → has folder → removed from REDIRECT_MAP
  // 'mp3-cutter-trimmer-online' → has folder → removed
  // 'csv-to-json-converter-online' → has folder → removed
  // 'text-summarizer-pro'    → has folder → removed
  // 'summary-generator'      → has folder → removed
  // 'video-to-mp3-advanced'  → has folder → removed
  // 'video-to-mp3-converter' → has folder → removed
  // 'plagiarism-detector-pro' → has folder → removed
  // 'ip-whois-lookup-advanced' → has folder → removed
  // 'favicon-generator'      → has folder → removed
  // 'image-color-extractor'  → has folder → removed
  // 'png-to-svg-converter'   → no target folder (png-to-svg doesn't exist) → removed
};

// Category redirect map: old category URLs → new /category/[slug]
const CATEGORY_REDIRECT_MAP: Record<string, string> = {
  'ai-tools': 'ai-writer-tools',
  'audio-tools': 'audio-tools',
  'utility-tools': 'converter-tools',
  'file-converter': 'converter-tools',
  // 'unit-converter' → removed: it's a live tool at /tools/unit-converter, not a category
  'image-tools': 'image-tools',
  'seo-tools': 'seo-tools',
  'security-tools': 'web-tools',
  'calculator-tools': 'date-time-tools',
  'developer-tools': 'developer-tools',
  'text-tools': 'text-tools',
  // 'blog' removed — /category/blog should redirect to /blog
};

// Tools permanently removed (410 Gone)
// ⚠️ NEVER add a slug here that has an app/tools/[slug]/page.tsx folder
// AND is listed in LIVE_TOOL_SLUGS — it will appear in sitemap but return 410.
const TOOLS_GONE = new Set([
  'processing',
  'result',
  // ai-image-generator → has folder + in LIVE_TOOL_SLUGS → moved back to live
  // ai-photo-enhancer  → has folder + in LIVE_TOOL_SLUGS → moved back to live
  'ai-landing-copy-generator',  // no useful replacement
  'screen-recording-tool',      // removed
  'video-reverser',             // removed
]);

// List of existing tools slugs (to check if a redirect should happen)
// ⚠️ Only include slugs that have an actual app/tools/[slug]/page.tsx folder
const EXISTING_TOOL_SLUGS = new Set([
  'age-calculator', 'age-calculator-online',
  'ai-art-generator', 'ai-article-rewriter', 'ai-blog-outline-generator',
  'ai-content-generator', 'ai-email-template-generator', 'ai-essay-writer',
  'ai-faq-generator', 'ai-image-generator', 'ai-image-upscaler',
  'ai-meta-description-generator', 'ai-photo-enhancer',
  'ai-press-release-generator',
  'ai-product-description-writer', 'ai-sales-copy-generator',
  'ai-summarizer', 'angle-unit-converter', 'archive-extractor',
  'article-generator', 'ascii-text-converter', 'attendance-calculator',
  'audio-batch-converter', 'audio-converter', 'audio-effects',
  'audio-fade-effects', 'audio-info-extractor', 'audio-normalizer',
  'audio-splitter', 'audio-to-text-converter', 'audio-to-text-converter-pro',
  'audio-trimmer', 'backlink-checker', 'barcode-generator', 'barcode-reader',
  'base64-encoder', 'base64-file-encoder', 'binary-to-text',
  'blur-image', 'bpm-detector',
  'business-days-calculator', 'canonical-url-checker', 'cdn-checker',
  'character-limit-checker', 'code-generator',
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
  'gif-to-video-converter',
  'gradient-generator', 'grammar-checker',
  'graphql-tester', 'h1-tag-analyzer', 'hash-generator', 'heic-to-jpg',
  'hex-to-decimal-converter', 'hex-to-rgb', 'html-minifier',
  'html-to-markdown', 'http-status-checker', 'image-background-remover',
  'image-batch-converter', 'image-color-extractor', 'image-compressor',
  'image-cropper',
  'image-info-extractor', 'image-resizer',
  'image-straightener', 'image-to-pdf',
  'internal-link-analyzer',
  'ip-whois-lookup', 'ip-whois-lookup-advanced', 'javascript-minifier',
  'jpg-to-png', 'json-formatter',
  'json-path-extractor',
  'json-to-csv-converter', 'jwt-decoder',
  'keyword-density-checker', 'link-extractor',
  'lorem-ipsum-generator', 'lyric-finder', 'markdown-to-html',
  'markdown-to-json', 'meeting-timezone-finder', 'merge-pdf',
  'meta-description-writer',
  'meta-tag-analyzer', 'meta-tags-extractor', 'mp3-cutter',
  'mp3-cutter-trimmer-online', 'mp4-converter',
  'mp4-to-gif', 'noise-remover', 'number-base-converter',
  'pitch-shifter',
  'plagiarism-checker', 'plagiarism-checker-advanced',
  'plagiarism-detector-pro', 'png-to-jpg',
  'podcast-editor', 'port-scanner',
  'qr-code-generator', 'qr-code-generator-free', 'qr-code-reader',
  'random-address-generator', 'random-color-generator',
  'random-color-generator-palette', 'random-date-generator',
  'random-email-generator', 'random-emoji-picker',
  'random-name-generator-free', 'random-name-picker',
  'random-number-generator', 'random-quote-generator',
  'random-string-generator', 'random-team-generator',
  'readability-score-checker', 'reading-time-estimator',
  'remove-empty-rows',
  'resume-builder', 'rgb-to-hex',
  'rotate-pdf', 'roman-numeral-converter',
  'schema-generator', 'schema-validator',
  'serp-preview', 'sort-text',
  'split-pdf', 'sql-formatter',
  'ssl-certificate-info', 'ssl-checker', 'style-converter', 'summary-generator',
  'svg-to-png', 'tax-calculator', 'temperature-converter',
  'text-analytics-tool', 'text-case-converter', 'text-diff-checker',
  'text-encryption-tool', 'text-sentiment-analyzer',
  'text-sentiment-analyzer-advanced', 'text-summarizer-pro',
  'text-to-speech',
  'time-duration-calculator', 'timezone-converter',
  'traceroute-tool',
  'unit-converter', 'unix-timestamp-converter',
  'unlock-pdf', 'url-encoder',
  'url-metadata-extractor', 'url-status-batch-checker', 'uuid-generator',
  'video-aspect-ratio-converter',
  'video-compressor', 'video-duration-reducer',
  'video-metadata-extractor',
  // 'video-speed-changer' — NO FOLDER — removed
  'video-to-gif', 'video-to-gif-converter', 'video-to-mp3',
  'video-to-mp3-advanced', 'video-to-mp3-converter', 'video-trim', 'video-trimmer',
  'video-watermark-remover', 'voice-modulator',
  'volume-booster', 'webp-converter',
  'website-downtime-checker',
  'what-is-my-ip', 'word-counter',
  'world-clock', 'xml-to-json',
  'yaml-parser',
  'yaml-to-json-converter', 'youtube-downloader', 'youtube-monetization-checker',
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
  // Handle /category/blog → /blog redirect
  if (pathname === '/category/blog') {
    return NextResponse.redirect(new URL('/blog', request.url), { status: 301 })
  }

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
  // ALWAYS-ON for confirmed bot countries (SG, VN, CN = $0.00 AdSense revenue).
  // Other countries gated by BLOCK_TIER3_ADS=true env var.
  //
  // KEPT (real users, even if low CPM):
  //   IN, PK, BD, PH, ID, MY, NG, EG, ZA
  //
  // BLOCKED ALWAYS: SG (310 bot visits/day), VN, CN (GFW)
  // BLOCKED with env var: low-CPM Africa, Central Asia, Middle East
  {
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

      // ── ALWAYS blocked — confirmed $0.00 bot traffic ──────────────────────
      const ALWAYS_BLOCKED = new Set([
        'SG', // Singapore  — 310 bot visits/day, $0.00 revenue, datacenter bots
        'VN', // Vietnam    — confirmed bot traffic, $0.00
        'CN', // China      — GFW blocks Google Ads entirely
        'KP', 'CU', 'IR', 'SY', // Sanctioned — Google Ads never served
      ])

      if (country && ALWAYS_BLOCKED.has(country)) {
        const res = NextResponse.next()
        res.headers.set('X-Low-Value-Traffic', '1')
        res.headers.set('X-Blocked-Country', country)
        return res
      }

      // ── CONDITIONAL block — enabled via BLOCK_TIER3_ADS=true ─────────────
      if (process.env.BLOCK_TIER3_ADS === 'true') {
        const LOW_CPM_BLOCKED = new Set([
          // ── Africa: ultra-low CPM < $0.08 ──
          'KE', 'GH', 'TZ', 'UG', 'ET', 'SD', 'SS', 'SO', 'ER',
          'CD', 'CG', 'CF', 'TD', 'ML', 'NE', 'BF', 'MR',
          'GN', 'GW', 'SL', 'LR', 'CI', 'TG', 'BJ', 'GM', 'CV',
          'MZ', 'MW', 'ZW', 'ZM', 'AO', 'BI', 'RW', 'MG', 'KM',
          'DJ', 'ST', 'LS', 'SZ',
          // ── Asia: bot-heavy + near-zero CPM ──
          'MM', 'KH', 'LA', 'NP', 'MN', 'TL',
          // ── Central Asia ──
          'AF', 'TJ', 'TM', 'KG', 'UZ',
          // ── Middle East: low advertiser spend ──
          'YE', 'IQ', 'LY',
        ])

        if (country && LOW_CPM_BLOCKED.has(country)) {
          const res = NextResponse.next()
          res.headers.set('X-Low-Value-Traffic', '1')
          return res
        }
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
