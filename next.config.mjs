/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Required for @imgly/background-removal (WebAssembly + large model files)
  webpack: (config, { isServer }) => {
    // Enable WebAssembly
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      layers: true,
    }

    // Prevent server-side bundling of the browser-only AI library
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : []),
        '@imgly/background-removal',
      ]
    }

    return config
  },

  // COEP/COOP headers — ONLY on processing page (needed for WebAssembly)
  // Do NOT apply globally — it blocks third-party ad iframes everywhere else
  async headers() {
    return [
      {
        source: '/tools/:tool*/processing',
        headers: [
          { key: 'Cross-Origin-Opener-Policy',   value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy',  value: 'require-corp' },
        ],
      },
    ]
  },
}

export default nextConfig
