import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
  },
  async redirects() {
    return [
      // Canonical hostname: www -> apex
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.sidrpowder.com' }],
        destination: 'https://sidrpowder.com/:path*',
        permanent: true,
      },
      // Legacy landing-page asset paths that may hold backlinks
      { source: '/assets/img/logo.png', destination: '/images/brand/logo.png', permanent: true },
      { source: '/assets/img/sidr.jpg', destination: '/images/products/sidr-powder.jpg', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
