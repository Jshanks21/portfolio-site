/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Inline the page's critical CSS so the first paint does not wait for a stylesheet (largest paint budget).
  experimental: { optimizeCss: true },
  // The empty blog page is gone (SOQ-145); old links land on the home page.
  async redirects() {
    return [{ source: '/blog', destination: '/', permanent: true }]
  },
}

module.exports = nextConfig
