/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://estate-epicenter.onrender.com',
  },
  images: {
    domains: ['estate-epicenter.onrender.com'],
  },
}

module.exports = nextConfig
