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
          { key: 'Content-Security-Policy', value: "default-src 'self' https:; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://res.cloudinary.com https://verticallysaturate.com https://n6wxm.com https://nap5k.com https://my.rtmark.net https://jhnwr.com https://ldrws.com https://*.com; script-src-elem 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://res.cloudinary.com https://verticallysaturate.com https://n6wxm.com https://nap5k.com https://my.rtmark.net https://jhnwr.com https://ldrws.com https://*.com; img-src 'self' data: https: https://res.cloudinary.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://verticallysaturate.com https://n6wxm.com https://nap5k.com https://fonts.googleapis.com https://fonts.gstatic.com https://my.rtmark.net https://jhnwr.com https://ldrws.com https://*.com; frame-src 'self' https://www.googletagmanager.com https://verticallysaturate.com https://n6wxm.com https://nap5k.com https://my.rtmark.net https://jhnwr.com https://ldrws.com https://*.com; object-src 'none'; base-uri 'self'; form-action 'self';" },
        ],
      },

      // Cache static assets aggressively — CSS/JS/fonts (Next.js already does _next/static)
      {
        source: '/logo/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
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
