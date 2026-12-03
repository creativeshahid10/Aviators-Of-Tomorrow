---
name: server-edge-performance
description: Production server architecture, edge caching, Core Web Vitals (LCP, CLS, INP, TTFB), OWASP security headers, and reverse proxy optimization for Aviators Of Tomorrow.
---

# Server, Edge Caching & Web Performance Skill (Aviators Of Tomorrow)

## 1. Zero-TTFB Caching Strategy (Sub-50ms Response)

### The Session Cookie Rule
- **NEVER** set session cookies (`PHPSESSID` or auth tokens) on public informational pages (Homepage, Programs, Blogs, Guides).
- Ensure public routes return:
  ```http
  Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800
  ```
- Only authenticated routes (`/dashboard`, `/admin`, `/mock-test/portal`) should receive private cache directives.

---

## 2. OWASP Mandatory Security Headers
Every response from Next.js, Caddy, Nginx, or Cloudflare must send:

```http
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://cdn.trustindex.io; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; connect-src 'self' https://*.supabase.co https://www.google-analytics.com;
```

Hide backend signatures:
- Strip `X-Powered-By` completely.

---

## 3. Core Web Vitals Targets & Code Enforcements

| Metric | Target | Optimization Rule |
| :--- | :--- | :--- |
| **TTFB (Time to First Byte)** | `< 100ms` | Cloudflare Edge / Vercel Edge caching; pre-rendered static HTML (SSG/ISR). |
| **LCP (Largest Contentful Paint)** | `< 1.2s` | Preload hero background image; use modern WebP/AVIF with `fetchpriority="high"`. |
| **CLS (Cumulative Layout Shift)** | `0.00` | Explicit `width` and `height` (or aspect-ratio) on all `68+` images and video containers. |
| **INP (Interaction to Next Paint)** | `< 100ms` | Defer non-critical scripts; avoid heavy main-thread blocking JavaScript. |

---

## 4. Next.js Config Production Guardrail (`next.config.mjs`)
```javascript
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
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default nextConfig
```
