/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'abcd.in'],
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig