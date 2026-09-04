/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ── Image Optimization (Next.js native + Cloudinary CDN) ──
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'quicktoolify.com',
      },
      {
        protocol: 'https',
        hostname: 'www.quicktoolify.com',
      },
      // Pexels image CDN domains
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'videos.pexels.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  // Increase body size limit for image upload API route (default 4MB → 22MB)
  experimental: {
    serverActions: {
      bodySizeLimit: '22mb',
    },
  },

  webpack: (config, { isServer }) => {
    if (isServer) {
      // Prevent server-side bundling of browser-only libraries
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : []),
        '@imgly/background-removal',
        'onnxruntime-web',
      ]
    } else {
      // Client-side: tell webpack to ignore onnxruntime-web imports inside @imgly
      // The library loads ort dynamically at runtime via CDN — no need to bundle it
      config.resolve = config.resolve || {}
      config.resolve.fallback = {
        ...(config.resolve.fallback || {}),
        'onnxruntime-web': false,
        'onnxruntime-web/webgpu': false,
      }

      // Also alias them to false so webpack doesn't error out
      config.resolve.alias = {
        ...(config.resolve.alias || {}),
        'onnxruntime-web$': false,
        'onnxruntime-web/webgpu': false,
      }
    }

    // Fix: pdfjs-dist & ort bundles use import.meta which Terser can't minify in CJS context
    if (!isServer) {
      const TerserPlugin = config.optimization?.minimizer?.find(
        (p) => p?.constructor?.name === 'TerserPlugin'
      )
      if (TerserPlugin) {
        const originalExclude = TerserPlugin.options?.exclude
        TerserPlugin.options.exclude = originalExclude
          ? [originalExclude, /ort.*\.mjs$/, /pdfjs.*\.mjs$/]
          : /ort.*\.mjs$|pdfjs.*\.mjs$/
      }
    }

    config.module = config.module || {}
    config.module.rules = config.module.rules || []

    // Treat ort and pdfjs mjs files as ESM to avoid import.meta errors
    config.module.rules.push({
      test: /ort.*\.mjs$|pdfjs.*\.mjs$/,
      type: 'javascript/esm',
    })

    return config
  },

  // ── Redirects for old URLs ─────────────────────────────────────────────────
  async redirects() {
    return [
      // Redirect old .html URLs to new tools
      {
        source: '/convert-image-formats-online-free.html',
        destination: '/tools/image-converter',
        permanent: true,
      },
      {
        source: '/compress-image-size-online-free.html',
        destination: '/tools/image-compressor',
        permanent: true,
      },
      {
        source: '/pdf-to-word-converter.html',
        destination: '/tools/pdf-to-word',
        permanent: true,
      },
      {
        source: '/free-language-translator-online.html',
        destination: '/tools/document-translator',
        permanent: true,
      },
      {
        source: '/remove-background-online-free.html',
        destination: '/tools/image-background-remover',
        permanent: true,
      },
      {
        source: '/fix-grammar-errors-online-free.html',
        destination: '/tools/grammar-checker',
        permanent: true,
      },
      {
        source: '/cron-job-generator-online-free.html',
        destination: '/tools/cron-job-generator',
        permanent: true,
      },
      {
        source: '/extract-text-from-image-ocr-online.html',
        destination: '/tools/extract-text-from-image',
        permanent: true,
      },
      {
        source: '/generate-seo-meta-descriptions-ai.html',
        destination: '/tools/meta-tag-generator',
        permanent: true,
      },
      {
        source: '/generate-instagram-captions-ai-free.html',
        destination: '/tools/instagram-caption-generator',
        permanent: true,
      },
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/add-prefix-suffix.html',
        destination: '/tools/add-prefix-suffix',
        permanent: true,
      },
      {
        source: '/image-editor.html',
        destination: '/tools/image-editor',
        permanent: true,
      },
      {
        source: '/split-audio-files-online-free.html',
        destination: '/tools/audio-splitter',
        permanent: true,
      },
      {
        source: '/code-minifier-online-free.html',
        destination: '/tools/code-minifier',
        permanent: true,
      },
      {
        source: '/compress-pdf-online-free.html',
        destination: '/tools/pdf-compressor',
        permanent: true,
      },
      {
        source: '/twitch-downloader.html',
        destination: '/tools/twitch-downloader',
        permanent: true,
      },
      {
        source: '/video-filters-effects.html',
        destination: '/tools/video-editor',
        permanent: true,
      },
      {
        source: '/calculate-exam-marks-grades-online.html',
        destination: '/tools/grade-calculator',
        permanent: true,
      },
      {
        source: '/check-today-gold-rate-live-price.html',
        destination: '/tools/gold-rate-calculator',
        permanent: true,
      },
      {
        source: '/combine-multiple-images-online-free.html',
        destination: '/tools/image-combiner',
        permanent: true,
      },
      {
        source: '/instagram-photo-downloader.html',
        destination: '/tools/instagram-downloader',
        permanent: true,
      },
      {
        source: '/convert-flac-to-mp3-online-free.html',
        destination: '/tools/audio-converter',
        permanent: true,
      },
      {
        source: '/binary-to-text-converter.html',
        destination: '/tools/binary-to-text',
        permanent: true,
      },
      {
        source: '/edit-video-online-no-watermark-free.html',
        destination: '/tools/video-editor',
        permanent: true,
      },
      {
        source: '/blog-outline-generator.html',
        destination: '/tools/blog-outline-generator',
        permanent: true,
      },
      {
        source: '/enhance-image-quality-ai-online.html',
        destination: '/tools/image-enhancer',
        permanent: true,
      },
      {
        source: '/image-cropper.html',
        destination: '/tools/image-cropper',
        permanent: true,
      },
      {
        source: '/bulk-image-resize.html',
        destination: '/tools/bulk-image-resizer',
        permanent: true,
      },
      {
        source: '/add-signature-to-pdf.html',
        destination: '/tools/sign-pdf',
        permanent: true,
      },
      {
        source: '/add-audio-to-video.html',
        destination: '/tools/add-audio-to-video',
        permanent: true,
      },
      {
        source: '/ai-text-summarizer-online-free.html',
        destination: '/tools/text-summarizer',
        permanent: true,
      },
      {
        source: '/convert-png-to-jpg-online-free.html',
        destination: '/tools/image-converter',
        permanent: true,
      },
      {
        source: '/convert-audio-formats-online-free.html',
        destination: '/tools/audio-converter',
        permanent: true,
      },
      {
        source: '/compress-video-online-free.html',
        destination: '/tools/video-compressor',
        permanent: true,
      },
      {
        source: '/text-styler.html',
        destination: '/tools/text-styler',
        permanent: true,
      },
      {
        source: '/ai-article-writer.html',
        destination: '/tools/article-writer',
        permanent: true,
      },
      {
        source: '/remove-line-breaks.html',
        destination: '/tools/remove-line-breaks',
        permanent: true,
      },
      {
        source: '/edit-pdf-online-free-no-signup.html',
        destination: '/tools/pdf-editor',
        permanent: true,
      },
      {
        source: '/broken-link-finder-online-free.html',
        destination: '/tools/broken-link-checker',
        permanent: true,
      },
      {
        source: '/crop-pdf-pages-online-free',
        destination: '/tools/crop-pdf',
        permanent: true,
      },
      {
        source: '/find-website-backlinks-checker-free.html',
        destination: '/tools/backlinks-checker',
        permanent: true,
      },
      {
        source: '/video-to-gif-converter',
        destination: '/tools/video-to-gif',
        permanent: true,
      },
      {
        source: '/video-to-gif-converter.html',
        destination: '/tools/video-to-gif',
        permanent: true,
      },
      {
        source: '/change-audio-speed-online-free.html',
        destination: '/tools/audio-speed-changer',
        permanent: true,
      },
      {
        source: '/online-gst-calculator',
        destination: '/tools/gst-calculator',
        permanent: true,
      },
      {
        source: '/convert-text-to-speech-online-free.html',
        destination: '/tools/text-to-speech',
        permanent: true,
      },
      {
        source: '/online-port-scanner',
        destination: '/tools/port-scanner',
        permanent: true,
      },
      {
        source: '/online-unit-converter',
        destination: '/tools/unit-converter',
        permanent: true,
      },
      {
        source: '/convert-gif-to-avif-online-free.html',
        destination: '/tools/image-converter',
        permanent: true,
      },
      {
        source: '/png-to-svg-converter.html',
        destination: '/tools/png-to-svg',
        permanent: true,
      },
      {
        source: '/convert-fig-to-png-online-free.html',
        destination: '/tools/figma-to-png',
        permanent: true,
      },
      {
        source: '/analyze-website-seo-score-free.html',
        destination: '/tools/seo-analyzer',
        permanent: true,
      },
      {
        source: '/extract-youtube-hashtags-online-free.html',
        destination: '/tools/youtube-hashtag-generator',
        permanent: true,
      },
      {
        source: '/bulk-image-converter.html',
        destination: '/tools/bulk-image-converter',
        permanent: true,
      },
      {
        source: '/flac-to-mp3-converter.html',
        destination: '/tools/audio-converter',
        permanent: true,
      },
      {
        source: '/mp4-to-avi-converter.html',
        destination: '/tools/video-converter',
        permanent: true,
      },
      {
        source: '/png-to-avif-converter.html',
        destination: '/tools/image-converter',
        permanent: true,
      },
      {
        source: '/translate-pdf-document-online-free.html',
        destination: '/tools/document-translator',
        permanent: true,
      },
      {
        source: '/ai-cold-email-writer-free.html',
        destination: '/tools/email-writer',
        permanent: true,
      },
      {
        source: '/youtube-downloader.html',
        destination: '/tools/youtube-downloader',
        permanent: true,
      },
      {
        source: '/dailymotion-downloader.html',
        destination: '/tools/dailymotion-downloader',
        permanent: true,
      },
      {
        source: '/convert-visio-to-powerpoint-online.html',
        destination: '/tools/pdf-to-powerpoint',
        permanent: true,
      },
      {
        source: '/convert-pdf-to-jpg-online-free.html',
        destination: '/tools/pdf-to-image',
        permanent: true,
      },
      {
        source: '/css-validator',
        destination: '/tools/css-validator',
        permanent: true,
      },
      {
        source: '/merge-videos-online-free.html',
        destination: '/tools/merge-videos',
        permanent: true,
      },
      {
        source: '/free-online-code-editor.html',
        destination: '/tools/code-editor',
        permanent: true,
      },
      {
        source: '/video-to-audio-converter-free.html',
        destination: '/tools/video-to-audio',
        permanent: true,
      },
      {
        source: '/video-to-audio-converter-free',
        destination: '/tools/video-to-audio',
        permanent: true,
      },
      {
        source: '/check-plagiarism-online-free-unlimited',
        destination: '/tools/plagiarism-checker',
        permanent: true,
      },
      {
        source: '/remove-unwanted-objects-from-photo.html',
        destination: '/tools/remove-object-from-image',
        permanent: true,
      },
      {
        source: '/convert-image-to-pdf-online-free',
        destination: '/tools/image-to-pdf',
        permanent: true,
      },
      {
        source: '/crop-video-online-free.html',
        destination: '/tools/video-cropper',
        permanent: true,
      },
      {
        source: '/html-validator-online-free.html',
        destination: '/tools/html-validator',
        permanent: true,
      },
      {
        source: '/file-splitter.html',
        destination: '/tools/file-splitter',
        permanent: true,
      },
      {
        source: '/sign-pdf-online-free.html',
        destination: '/tools/sign-pdf',
        permanent: true,
      },
      {
        source: '/image-filters-effects-online-free.html',
        destination: '/tools/image-filters',
        permanent: true,
      },
      {
        source: '/adjust-audio-volume-online-free.html',
        destination: '/tools/audio-volume-changer',
        permanent: true,
      },
      {
        source: '/pdf-password-protector.html',
        destination: '/tools/pdf-password-protector',
        permanent: true,
      },
      {
        source: '/css-minifier-online-free.html',
        destination: '/tools/css-minifier',
        permanent: true,
      },
      {
        source: '/change-audio-speed.html',
        destination: '/tools/audio-speed-changer',
        permanent: true,
      },
      {
        source: '/change-audio-pitch.html',
        destination: '/tools/audio-pitch-changer',
        permanent: true,
      },
      {
        source: '/text-to-json-converter.html',
        destination: '/tools/json-formatter',
        permanent: true,
      },
      {
        source: '/json-validator.html',
        destination: '/tools/json-validator',
        permanent: true,
      },
      {
        source: '/audio-fade-in-out.html',
        destination: '/tools/audio-fade-in-out',
        permanent: true,
      },
      {
        source: '/audio-fade-in-out-online-free.html',
        destination: '/tools/audio-fade-in-out',
        permanent: true,
      },
      {
        source: '/resize-image-for-social-media.html',
        destination: '/tools/social-media-image-resizer',
        permanent: true,
      },
      {
        source: '/add-watermark-to-image-online-free.html',
        destination: '/tools/add-watermark-to-image',
        permanent: true,
      },
      {
        source: '/audio-effects.html',
        destination: '/tools/audio-effects',
        permanent: true,
      },
      {
        source: '/facebook-photo-downloader.html',
        destination: '/tools/facebook-downloader',
        permanent: true,
      },
      {
        source: '/ai-resume-builder.html',
        destination: '/tools/resume-builder',
        permanent: true,
      },
      {
        source: '/audio-equalizer-online-free.html',
        destination: '/tools/audio-equalizer',
        permanent: true,
      },
      {
        source: '/trim-video-online-free.html',
        destination: '/tools/video-trimmer',
        permanent: true,
      },
      {
        source: '/pdf-splitter.html',
        destination: '/tools/pdf-splitter',
        permanent: true,
      },
      // Redirect old category URLs
      {
        source: '/image-tools/image-converter',
        destination: '/tools/image-converter',
        permanent: true,
      },
      // Legacy SEO path from old site structure — keep this redirect here so GSC
      // continues to map /file-converter/document-translator to the current tool.
      {
        source: '/file-converter/document-translator',
        destination: '/tools/document-translator',
        permanent: true,
      },
      {
        source: '/text-tools/word-counter',
        destination: '/tools/word-counter',
        permanent: true,
      },
      // Fix 5xx server error URLs
      {
        source: '/text-tools.html',
        destination: '/category/text-tools',
        permanent: true,
      },
      {
        source: '/text-tools',
        destination: '/category/text-tools',
        permanent: true,
      },
      // Fix soft 404 — direct redirect bypasses double-hop
      {
        source: '/check-youtube-monetization-eligibility',
        destination: '/tools/youtube-monetization-checker',
        permanent: true,
      },
      {
        source: '/check-youtube-monetization-eligibility.html',
        destination: '/tools/youtube-monetization-checker',
        permanent: true,
      },
      {
        source: '/seo-tools/backlinks-checker',
        destination: '/tools/backlinks-checker',
        permanent: true,
      },
      {
        source: '/seo-tools/seo-analyzer',
        destination: '/tools/seo-analyzer',
        permanent: true,
      },
      {
        source: '/seo-tools/website-traffic-checker',
        destination: '/tools/website-traffic-checker',
        permanent: true,
      },
      {
        source: '/image-tools/figma-to-png',
        destination: '/tools/figma-to-png',
        permanent: true,
      },
      {
        source: '/downloader-tools/youtube-downloader',
        destination: '/tools/youtube-downloader',
        permanent: true,
      },

      // Redirect old non-.html tool URLs (no extension)
      {
        source: '/instagram-photo-downloader',
        destination: '/tools/instagram-downloader',
        permanent: true,
      },
      {
        source: '/merge-videos-online-free',
        destination: '/tools/merge-videos',
        permanent: true,
      },
      {
        source: '/remove-background-online-free',
        destination: '/tools/image-background-remover',
        permanent: true,
      },
      {
        source: '/binary-to-text-converter',
        destination: '/tools/binary-to-text',
        permanent: true,
      },

      // Redirect old .html files from GSC 404 list
      {
        source: '/convert-excel-to-powerpoint-online-free.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/edit-powerpoint-online-free.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/content-summarizer-online-free.html',
        destination: '/tools/text-summarizer',
        permanent: true,
      },
      {
        source: '/seo-checker-online-free.html',
        destination: '/tools/seo-analyzer',
        permanent: true,
      },
      {
        source: '/keyword-research-tool-online-free.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ja/pdf-online-shomei-muryou.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/text-to-speech.html',
        destination: '/tools/text-to-speech',
        permanent: true,
      },
      {
        source: '/google-rank-checker-online-free.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/convert-webp-to-',
        destination: '/tools/webp-converter',
        permanent: true,
      },
      {
        source: '/file-shredder-online-free.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/converter-tools.html',
        destination: '/category/converter-tools',
        permanent: true,
      },
      {
        source: '/audio-equalizer.html',
        destination: '/tools/audio-equalizer',
        permanent: true,
      },
      {
        source: '/remove-background-online-free',
        destination: '/tools/image-background-remover',
        permanent: true,
      },

      // Redirect language prefixes (de/, es/, ar/, ja/) to homepage
      {
        source: '/de/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/es/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ar/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ja/:path*',
        destination: '/',
        permanent: true,
      },

      // Redirect video tutorial pages (video/) to homepage
      {
        source: '/video/:path*',
        destination: '/',
        permanent: true,
      },
      // Redirect old subdomains (blog.quicktoolify.com, tools.quicktoolify.com, freetools.quicktoolify.com)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'blog.quicktoolify.com',
          },
        ],
        destination: 'https://www.quicktoolify.com/blog',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'tools.quicktoolify.com',
          },
        ],
        destination: 'https://www.quicktoolify.com/tools',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'freetools.quicktoolify.com',
          },
        ],
        destination: 'https://www.quicktoolify.com/tools',
        permanent: true,
      },
      // Check youtube monetization eligibility
      {
        source: '/check-youtube-monetization-eligibility.html',
        destination: '/tools/youtube-monetization-checker',
        permanent: true,
      },
      // Also, make sure www and non-www redirect (but Vercel might handle this)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'quicktoolify.com',
          },
        ],
        destination: 'https://www.quicktoolify.com/:path*',
        permanent: true,
      },
    ];
  },

  // ── HTTP Headers ───────────────────────────────────────────────────────────
  async headers() {
    return [
      // COEP/COOP — only on processing pages (needed for pdfjs WebAssembly SharedArrayBuffer)
      {
        source: '/tools/:tool*/processing',
        headers: [
          { key: 'Cross-Origin-Opener-Policy',  value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
        ],
      },

      // Security + SEO headers — applied globally
      {
        source: '/(.*)',
        headers: [
          // Prevent clickjacking
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Prevent MIME sniffing
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // XSS protection (legacy browsers)
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          // Referrer policy — sends referrer to same origin, partial to cross-origin
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Permissions policy — disable unnecessary browser features
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          // Content Security Policy — allow ad networks, analytics, and fonts
          { key: 'Content-Security-Policy', value: "default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https: data: blob:; script-src-elem 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://adservice.google.com https://www.googletagservices.com https: data: blob:; img-src 'self' data: https: https://res.cloudinary.com https://images.pexels.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https: data: blob:; frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https: data: blob:; object-src 'none'; base-uri 'self'; form-action 'self';" },
        ],
      },

      // Cache static assets aggressively — CSS/JS/fonts (Next.js already does _next/static)
      {
        source: '/logo/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },

      // Tool pages — short cache so Google always gets fresh HTML (no stale hreflang etc.)
      {
        source: '/tools/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },

      // Category pages — short cache
      {
        source: '/category/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },

      // Homepage — revalidate frequently (important for GSC)
      {
        source: '/',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=1800, stale-while-revalidate=3600' },
        ],
      },

      // Cache sitemap & robots for 1 hour (allows Googlebot to get fresh index)
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ]
  },
}

export default nextConfig
