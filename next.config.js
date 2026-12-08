/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://petlink-api-jq3y.onrender.com/:path*',
      },
    ];
  },
};

module.exports = nextConfig;