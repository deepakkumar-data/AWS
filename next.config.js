/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // AWS Amplify works best with default output
  // Remove standalone for Amplify compatibility
}

module.exports = nextConfig

