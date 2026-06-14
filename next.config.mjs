/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Increase body size limit for image upload API route (default is 4MB, we need 20MB)
  experimental: {
    serverActions: {
      bodySizeLimit: '22mb',
    },
  },

  // API route body size config
  async rewrites() {
    return []
  },
}

// Override body parser limit for /api routes via custom server config
// Note: In Next.js App Router, body size is controlled via route segment config
export default nextConfig
