# Aviators Of Tomorrow — Full Security, SEO, Blog & Speed Optimization Audit

**Benchmarked Against:** `ixartz/Next-js-Boilerplate`, Next.js 15 App Router Metadata/RSC standards, and OWASP HTTP Security Header guidelines.  
**Codebase:** `h:\Aviators Of Tomorrow`

---

## 1. Home Page & Site Completeness Audit
- **Home Page (`src/app/page.tsx`)**: All 11 sections are present (`HeroSection`, `CoursesShowcase`, `FlagshipCourseBlock`, `ScholarshipAndWhyChoose`, `ConversionToolsSection`, `MentorCredibilityBento`, `AirlineMarquee`, `CampusBentoGrid`, `ReviewsCarousel`, `FaqSection`, `PreFooterBanner`). No critical section is missing.
- **Sitemap Coverage**: 85/85 live WordPress blogs (`public/images/blogs/`) + 27/29 live pages covered (only `/akasa-cpp` and `/thank-you` intentionally skipped per owner).

---

## 2. What Is Already Strong (Pass)
| Area | Current Implementation | Status |
| --- | --- | --- |
| **Security Headers** | `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false` in `next.config.mjs` | Pass |
| **Secret Isolation** | `SUPABASE_SERVICE_ROLE_KEY` restricted to server-only `src/lib/supabase/admin.ts` | Pass |
| **Input Validation** | `sanitizeIndianPhone` + `ALLOWED_EDU_LEVELS` whitelist in `src/app/api/leads/route.ts` | Pass |
| **SEO & AEO** | Dynamic `sitemap.ts` (all 90 blogs + programs + guides + city hubs), `robots.ts`, `llms.txt`, JSON-LD (`Course`, `FAQPage`, `BlogPosting`, `Person`, `EducationalOrganization`), 301 redirects | Pass |
| **Performance** | Next.js 15 RSCs, AVIF/WebP `next/image`, edge `Cache-Control` on public pages, compact mobile video (1.15 MB) | Pass |

---

## 3. Top 5 High-Impact Upgrades to Beat Competitors

1. **Security — Fail-Closed Webhook Auth (`src/app/api/webhooks/dograh-call/route.ts`)**
   - Currently, if `DOGRAH_WEBHOOK_SECRET` is missing or placeholder, the check is skipped and unauthenticated POST requests are accepted.
   - **Fix:** Fail closed in production (`503` if secret unconfigured) and enforce `x-dograh-secret` verification.
2. **Security — CSP Header & API Rate Limiting (`next.config.mjs`, `/api/leads`, `/api/mock-tests`)**
   - Add a `Content-Security-Policy` header in `next.config.mjs` and lightweight per-IP rate limiting on `POST /api/leads` and `POST /api/mock-tests` to block bot spam.
3. **Blogs & SEO — Unique Featured Images for Top 5 Curated Blogs (`src/data/blogs.ts`)**
   - Top 5 curated articles currently omit `featuredImage`, causing all 5 cards at the top of `/blogs` to show the same `/images/mega-dgca-cpl.webp` fallback.
   - **Fix:** Assign 5 distinct aviation images from `public/images/` (`bento-cockpit.webp`, `bento-simulator.webp`, `bento-fleet.webp`, `bento-apron.webp`, `mega-rtr-radio.webp`).
4. **SEO — Per-Blog OpenGraph Images (`src/app/blogs/[slug]/page.tsx`)**
   - Pass each blog's `featuredImage` into `buildRouteMetadata()` so all 90 articles get unique WhatsApp/LinkedIn/Google Discover social previews.
5. **Speed (LCP) — `preload="metadata"` on Heavy Videos (`FlagshipCourseBlock.tsx`, `HeroSection.tsx`)**
   - Simulator video (`5.48 MB`) and desktop hero video (`3.72 MB`) should use `preload="metadata"` so initial mobile 4G LCP stays fast while WebP posters (`20–50 KB`) paint instantly.
