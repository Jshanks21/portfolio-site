/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The empty blog page is gone (SOQ-145); old links land on the home page.
  async redirects() {
    return [{ source: '/blog', destination: '/', permanent: true }]
  },
}

module.exports = nextConfig
