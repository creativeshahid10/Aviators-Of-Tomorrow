/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=(), payment=()',
          },
        ],
      },
      ...(process.env.NODE_ENV === 'production'
        ? [
            {
              // Zero-cookie edge cache directive for public informational pages in production
              source: '/((?!api|admin|mock-test/portal).*)',
              headers: [
                {
                  key: 'Cache-Control',
                  value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
                },
              ],
            },
          ]
        : []),
    ]
  },
  async redirects() {
    return [
      {
        source: '/best-pilot-training-in-india-2',
        destination: '/programs/dgca-cpl-ground-classes',
        permanent: true,
      },
      {
        source: '/best-pilot-training-institute-in-india',
        destination: '/',
        permanent: true,
      },
      {
        source: '/pilot-training-institute',
        destination: '/programs/dgca-cpl-ground-classes',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
