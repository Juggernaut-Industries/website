import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { routing } from './src/i18n/routing';

const withNextIntl = createNextIntlPlugin();
const defaultPrefix = `/${routing.defaultLocale}`;
const reservedSegments = [...routing.locales, 'api', 'assets', '_next', '_vercel', 'opengraph-image'];

const nextConfig: NextConfig = {
  // Same-origin config rewrites avoid the proxy's redirect loop when self-hosted.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: '/', destination: defaultPrefix },
        {
          source: `/:path((?!(?:${reservedSegments.join('|')})(?:/|$))[^.]+)`,
          destination: `${defaultPrefix}/:path`,
        },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: `${defaultPrefix}/:path*`, destination: '/:path*', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'media.istockphoto.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default withNextIntl(nextConfig);
