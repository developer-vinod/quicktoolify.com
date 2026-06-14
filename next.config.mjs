/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Increase body size limit for image upload API route (default 4MB → 22MB)
  experimental: {
    serverActions: {
      bodySizeLimit: '22mb',
    },
  },

  webpack: (config, { isServer }) => {
    // Prevent server-side bundling of browser-only libraries
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : []),
        '@imgly/background-removal',
      ]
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

  // COEP/COOP headers — only on processing pages (needed for pdfjs WebAssembly)
  // Scoped to /processing routes only — prevents breaking ad iframes site-wide
  async headers() {
    return [
      {
        source: '/tools/:tool*/processing',
        headers: [
          { key: 'Cross-Origin-Opener-Policy',  value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
        ],
      },
    ]
  },
}

export default nextConfig
