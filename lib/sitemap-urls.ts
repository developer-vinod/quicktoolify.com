/**
 * sitemap-urls.ts
 * 
 * Central, filesystem-independent list of all live tool slugs.
 * Used by sitemap.ts — avoids existsSync() which breaks on Vercel Edge.
 * 
 * HOW TO UPDATE: When you add a new tool, add its slug to LIVE_TOOL_SLUGS.
 * When you remove a tool (add to REDIRECT_MAP in middleware), remove from here.
 */

export const LIVE_TOOL_SLUGS: string[] = [
  // ── Image Tools ──────────────────────────────────────────────────────────
  'image-background-remover',
  'image-compressor',
  'image-resizer',
  'jpg-to-png',
  'png-to-jpg',
  'image-to-pdf',
  'image-cropper',
  'ai-image-upscaler',
  'heic-to-jpg',
  'webp-converter',
  'svg-to-png',
  'blur-image',
  'image-straightener',
  'image-info-extractor',
  'ai-image-generator',
  'ai-art-generator',
  'ai-photo-enhancer',
  'image-batch-converter',
  'image-color-extractor',
  'favicon-generator',
  'palette-generator',

  // ── SEO Tools ────────────────────────────────────────────────────────────
  'meta-tag-analyzer',
  'serp-preview',
  'keyword-density-checker',
  'backlink-checker',
  'page-speed-test',
  'ssl-checker',
  'ssl-certificate-info',
  'canonical-url-checker',
  'schema-generator',
  'schema-validator',
  'meta-tags-extractor',
  'url-metadata-extractor',
  'page-title-extractor',
  'h1-tag-analyzer',
  'internal-link-analyzer',

  // ── PDF Tools ────────────────────────────────────────────────────────────
  'pdf-compressor',
  'merge-pdf',
  'split-pdf',
  'pdf-to-jpg',
  'word-to-pdf',
  'unlock-pdf',
  'rotate-pdf',
  'pdf-to-excel',
  'pdf-watermark',
  'pdf-page-remover',
  'epub-pdf-converter',
  'pdf-metadata-editor',
  'pdf-to-word-converter',
  'pdf-to-image',

  // ── Text Tools ───────────────────────────────────────────────────────────
  'word-counter',
  'grammar-checker',
  'plagiarism-checker',
  'plagiarism-checker-advanced',
  'paraphrase-tool',
  'text-case-converter',
  'lorem-ipsum-generator',
  'text-diff-checker',
  'sort-text',
  'remove-duplicates',
  'remove-empty-rows',
  'text-to-speech',
  'readability-score-checker',
  'reading-time-estimator',
  'character-limit-checker',
  'text-encryption-tool',
  'text-sentiment-analyzer',
  'text-sentiment-analyzer-advanced',
  'text-analytics-tool',
  'style-converter',
  'ascii-text-converter',
  'binary-to-text',
  'html-to-markdown',
  'markdown-to-html',
  'markdown-to-json',
  'content-optimizer',

  // ── AI Writing Tools ─────────────────────────────────────────────────────
  'ai-summarizer',
  'article-generator',
  'ai-content-generator',
  'ai-article-rewriter',
  'ai-faq-generator',
  'ai-meta-description-generator',
  'ai-blog-outline-generator',
  'ai-essay-writer',
  'ai-email-template-generator',
  'ai-press-release-generator',
  'ai-product-description-writer',
  'ai-sales-copy-generator',
  'meta-description-writer',

  // ── Developer Tools ──────────────────────────────────────────────────────
  'json-formatter',
  'url-encoder',
  'base64-encoder',
  'hash-generator',
  'uuid-generator',
  'regex-tester',
  'sql-formatter',
  'html-minifier',
  'css-formatter',
  'javascript-minifier',
  'xml-to-json',
  'csv-to-json-converter',
  'json-to-csv-converter',
  'excel-to-json',
  'yaml-parser',
  'yaml-to-json-converter',
  'base64-file-encoder',
  'json-path-extractor',
  'code-generator',
  'graphql-tester',
  'jwt-decoder',
  'data-validator',
  'http-status-checker',
  'url-status-batch-checker',
  'cdn-checker',

  // ── Calculator Tools ─────────────────────────────────────────────────────
  'age-calculator',
  'currency-converter',
  'unit-converter',
  'date-calculator',
  'tax-calculator',
  'temperature-converter',
  'angle-unit-converter',
  'column-calculator',
  'attendance-calculator',
  'business-days-calculator',
  'time-duration-calculator',
  'timestamp-converter',
  'unix-timestamp-converter',
  'epoch-converter',
  'timezone-converter',
  'world-clock',
  'meeting-timezone-finder',
  'roman-numeral-converter',
  'hex-to-decimal-converter',
  'number-base-converter',

  // ── Color Tools ──────────────────────────────────────────────────────────
  'color-picker',
  'gradient-generator',
  'hex-to-rgb',
  'rgb-to-hex',
  'contrast-checker',
  'color-palette-extractor',
  'color-accessibility-checker',
  'color-blind-simulator',
  'color-harmony-generator',
  'color-name-finder',
  'color-shades-generator',
  'color-space-converter',
  'color-thesaurus',

  // ── Security / Web Tools ─────────────────────────────────────────────────
  'password-generator',
  'what-is-my-ip',
  'dns-lookup',
  // Excluded pending a real server-side scanning implementation.
  // ssl-checker already listed above under SEO Tools — removed duplicate
  'traceroute-tool',
  'ip-whois-lookup',
  // Excluded pending a real server-side check (browser fetches are CORS-limited).

  // ── File Tools ───────────────────────────────────────────────────────────
  'file-compressor',
  'file-splitter',
  'file-merger',
  'file-hash-checker',
  'file-metadata-extractor',
  'file-size-converter',
  'archive-extractor',
  'document-merger',
  'duplicate-file-finder',
  'excel-formula-builder',
  'excel-duplicate-remover',
  'excel-text-extractor',
  'csv-excel-converter',
  'pivot-table-generator',

  // ── Video Tools ──────────────────────────────────────────────────────────
  'video-to-mp3',
  // Excluded until the page performs actual video trimming instead of returning the original file.
  'video-compressor',
  'video-to-gif',
  'mp4-to-gif',
  'video-metadata-extractor',
  'video-aspect-ratio-converter',
  'video-duration-reducer',
  // 'video-speed-changer' — removed: no app/tools/video-speed-changer folder exists → was 404 in GSC
  'video-watermark-remover',
  'mp4-converter',
  'gif-to-video-converter',

  // ── Audio Tools ──────────────────────────────────────────────────────────
  'audio-trimmer',
  'mp3-cutter',
  'audio-converter',
  'm4a-to-mp3-converter',
  'noise-remover',
  'audio-normalizer',
  'audio-splitter',
  'audio-effects',
  'audio-fade-effects',
  'audio-batch-converter',
  'audio-info-extractor',
  'pitch-shifter',
  'volume-booster',
  'bpm-detector',
  'podcast-editor',
  'voice-modulator',
  'audio-to-text-converter',
  'audio-to-text-converter-pro',

  // ── Random Tools ─────────────────────────────────────────────────────────
  'random-number-generator',
  'random-name-generator-free',
  'random-string-generator',
  'random-team-generator',
  'random-color-generator',
  'random-color-generator-palette',
  'random-date-generator',
  'random-email-generator',
  'random-emoji-picker',
  'random-quote-generator',
  'random-address-generator',
  'coin-flip',

  // ── Downloader Tools ─────────────────────────────────────────────────────
  'youtube-downloader',
  'youtube-monetization-checker',

  // ── Additional Live Tools ─────────────────────────────────────────────────
  'add-watermark-video',
  'age-calculator-online',
  // The following 4 slugs canonicalize to a different URL — excluded from sitemap.
  // They are kept as routes (users may have bookmarks/links) but set noindex.
  //   email-server-status-checker → /tools/email-server-checker
  //   port-scanner-security-check → /tools/port-scanner
  //   video-trim                  → /tools/video-trimmer
  //   website-downtime-detector   → /tools/website-downtime-checker
  'email-server-checker',       // canonical URL — included
  'robots-txt-generator',
  'generate-sitemap-online',
  // 'screen-recording-tool' → has a live page (robots.index=true, self-canonical)
  //   but excluded from sitemap pending resolution — add back or noindex.
  // 'video-reverser'        → same situation.

  // ── Distinct tools not elsewhere in the sitemap ──────────────────────────
  // These five have no close twin in the sitemapped list. They are live,
  // self-canonical, indexable pages with different keyword targets.
  'ai-landing-copy-generator',  // distinct: landing-page copy generator
  'random-name-picker',         // distinct: name wheel / picker UX vs generator
  'video-to-mp3-advanced',      // distinct: adds timestamp trim + quality options
  'screen-recording-tool',      // live page, self-canonical, indexable
  'video-reverser',             // live page, self-canonical, indexable

  // ── Utility / Misc ───────────────────────────────────────────────────────
  'resume-builder',
  'barcode-generator',
  'barcode-reader',
  'qr-code-generator-free',
  'qr-code-reader',
  'countdown-timer',
  'link-extractor',
  'lyric-finder',
  'pnr-status-checker',
]

// High-priority tools for sitemap (priority: 0.95 vs 0.85)
export const HIGH_PRIORITY_SLUGS = new Set([
  'image-compressor', 'image-background-remover', 'image-resizer',
  'jpg-to-png', 'png-to-jpg', 'image-cropper', 'heic-to-jpg',
  'pdf-compressor', 'merge-pdf', 'split-pdf', 'pdf-to-jpg',
  'word-to-pdf', 'unlock-pdf', 'rotate-pdf', 'pdf-to-excel',
  'pdf-watermark', 'pdf-page-remover',
  'word-counter', 'password-generator', 'resume-builder',
  'qr-code-generator-free', 'barcode-generator',
  'json-formatter', 'url-encoder', 'base64-encoder',
  'grammar-checker', 'plagiarism-checker', 'paraphrase-tool',
  'ai-summarizer', 'article-generator', 'text-to-speech',
  'ai-content-generator', 'ai-article-rewriter', 'ai-faq-generator',
  'ai-meta-description-generator',
  'video-to-mp3', 'mp3-cutter', 'audio-trimmer', 'noise-remover',
  'youtube-downloader', 'youtube-monetization-checker',
  'meta-tag-analyzer', 'serp-preview', 'keyword-density-checker',
  'backlink-checker', 'page-speed-test',
  'age-calculator', 'currency-converter', 'unit-converter',
  'unix-timestamp-converter', 'timezone-converter', 'date-calculator',
  'color-picker', 'gradient-generator', 'hash-generator',
  'hex-to-rgb', 'rgb-to-hex', 'contrast-checker',
  'uuid-generator', 'regex-tester', 'sql-formatter',
  'text-case-converter', 'lorem-ipsum-generator',
  'image-to-pdf', 'webp-converter', 'svg-to-png', 'ai-image-upscaler',
  'excel-to-json', 'csv-excel-converter', 'excel-formula-builder',
  'what-is-my-ip', 'dns-lookup',
  'file-compressor', 'coin-flip', 'random-number-generator',
])
