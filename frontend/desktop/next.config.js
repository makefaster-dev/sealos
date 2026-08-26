/** @type {import('next').NextConfig} */
const path = require('path');
const isProduction = process.env.NODE_ENV === 'production';
const { i18n } = require('./next-i18next.config');

const nextConfig = {
  i18n,
  reactStrictMode: false,
  async redirects() {
    if (isProduction) {
      return [
        {
          source: '/api/dev/:slug',
          destination: '/',
          permanent: true
        }
      ];
    } else {
      return [];
    }
  },
  swcMinify: isProduction,
  output: 'standalone',
  transpilePackages: ['@sealos/ui', 'sealos-desktop-sdk', '@sealos/driver'],
  webpack(config, { isServer }) {
    if (!isServer && config.optimization?.splitChunks) {
      // Merge sub-30KB shared chunks so the entry needs fewer round trips.
      config.optimization.splitChunks.minSize = 30000;
    }
    return config;
  },
  experimental: {
    outputFileTracingRoot: path.join(__dirname, '../'),
    // Inline the critical CSS rules into the document and load the
    // stylesheet asynchronously instead of render-blocking.
    optimizeCss: true
  }
};

module.exports = nextConfig;
