# Aviators Of Tomorrow (aviatorsoftomorrow.com) - Full Website Audit Report

**Audit Date**: November 2026  
**Audited URL**: https://aviatorsoftomorrow.com  
**Audit Scope**: Performance, SEO, AEO, Server/Hosting, Code Architecture, Security, Conversion

---

## 1. Executive Summary & Scores

| Category | Score | Status | Primary Bottleneck |
| :--- | :---: | :---: | :--- |
| **Overall Website Score** | **64 / 100** | ⚠️ Needs Optimization | Broken page cache, script bloat, missing schemas |
| **Speed & Core Web Vitals** | **52 / 100** | 🔴 Poor | TTFB ~500ms+, Cache MISS, 32 scripts, uncompressed PNGs |
| **SEO (Search Engine Optimization)** | **74 / 100** | 🟡 Moderate | Good metadata; issues with duplicate slug (-2), small OG image |
| **AEO (Answer Engine Optimization)** | **45 / 100** | 🔴 Critical Gap | No Course schema, no FAQ schema, no llms.txt, generic H2s |
| **Coding & Architecture** | **68 / 100** | 🟡 Decent | GeneratePress is clean, but 85KB inline CSS and 16 inline scripts |
| **Server & Security** | **60 / 100** | 🟡 Moderate | Hostinger CDN active, but session cookies break cache; missing OWASP headers |
| **Mobile & UX / CRO** | **78 / 100** | 🟢 Good | Responsive layout, WhatsApp button, clear primary CTA |

---

## 2. Technical Stack Detected

- **CMS**: WordPress
- **Theme**: GeneratePress Premium (`generatepress` + `gp-premium`)
- **Host / CDN**: Hostinger (`hpanel`, `hcdn` Edge Mumbai, PHP 8.5.x)
- **Caching Plugin**: FlyingPress (Currently failing to cache public hits)
- **SEO Plugin**: Rank Math SEO
- **Tracking & Analytics**: Google Tag Manager (`GT-WRHS98K`), PixelYourSite (`public.js`, `sha256.js`, `js.cookie`), Google Site Kit
- **Social / Reviews**: Trustindex (`cdn.trustindex.io/loader.js`), WP WhatsApp Chat (`wp-whatsapp-chat`)
- **Block Builder**: Ultimate Blocks (`ultimate-blocks`)

---

## 3. Detailed Findings by Category

### A. Server & Speed (Core Web Vitals) — Score: 52/100
1. **Critical Cache Bypass (PHPSESSID Leak)**:
   - Every visit to the homepage generates a session cookie (`set-cookie: PHPSESSID=...`) and sends `Cache-Control: no-store, no-cache, must-revalidate`.
   - **Result**: `x-flying-press-cache: MISS` and `x-hcdn-cache-status: DYNAMIC`. Neither Hostinger CDN nor FlyingPress caches the HTML. Every visitor triggers a full PHP execution with ~500ms TTFB.
   - **Root Cause**: Likely `PixelYourSite` or another tracking plugin starting PHP sessions on `init`.
2. **Heavy Script & Asset Overhead**:
   - 16 external script files + 16 inline script blocks.
   - Blocking jQuery & jQuery Migrate loaded in document head.
   - Multiple tracking libraries (GTM + Site Kit + PixelYourSite).
3. **Image Optimization Gaps**:
   - 68 image tags on the homepage; 20 are legacy PNG/JPG formats instead of compressed WebP/AVIF.
   - 0 / 68 images have native `loading="lazy"` attributes.
   - Raw filenames used in production (e.g., `ChatGPT-Image-Mar-5-2026-11_35_10-AM-1024x683.png`).
4. **Google Fonts**:
   - Render-blocking external requests to `fonts.googleapis.com` instead of self-hosted local fonts.

### B. SEO (Search Engine Optimization) — Score: 74/100
1. **Title & Meta Description**:
   - Title: `Aviators of Tomorrow | Best Pilot Training Institute in india` ("india" should be capitalized "India").
   - Meta Description: 189 characters (exceeds Google mobile cutoff of 155-160 characters).
2. **OpenGraph / Social Sharing**:
   - `og:image` is set to `Trusted-Business.png` with dimensions 200x200 px. WhatsApp, LinkedIn, and Facebook require at least 1200x630 px for rich previews.
3. **URL Slugs**:
   - Duplicate URL slug detected: `/best-pilot-training-in-india-2/` (the `-2` weakens search authority and signals content duplication).
4. **Image Alt Tags**:
   - 7 images completely lack descriptive ALT text.

### C. AEO (Answer Engine Optimization) & AI Readiness — Score: 45/100
1. **Missing Educational & Course Schemas**:
   - Offers pilot training, CPL, ATPL, and DGCA ground classes, but has **0 `Course` schemas** and **0 `EducationalOccupationalProgram` schemas**.
2. **Missing FAQ Schema**:
   - FAQ block exists on the homepage ("Here’s one answer that will clear all your doubts!"), but lacks `FAQPage` JSON-LD schema, missing out on Google rich snippets and AI answer extraction.
3. **Incomplete Organization Schema**:
   - Phone number is `None` and social profiles (`sameAs`) are `None` in the Organization JSON-LD markup.
4. **No `llms.txt`**:
   - Missing `/llms.txt` file (used by modern AI crawlers like Perplexity, ChatGPT Search, and Gemini to index brand capabilities).
5. **Headings Structure for AI Extraction**:
   - H2 headings are marketing-heavy rather than structured entity questions (e.g., "What is the DGCA CPL Ground Classes syllabus and eligibility?").

### D. Security & Best Practices — Score: 60/100
1. **Information Disclosure**:
   - Header `X-Powered-By: PHP/8.5.13` exposes server backend language and version.
2. **Missing Recommended OWASP Security Headers**:
   - `Strict-Transport-Security` (HSTS) is absent.
   - `X-Content-Type-Options: nosniff` is absent.
   - `X-Frame-Options: SAMEORIGIN` is absent.
   - `Referrer-Policy: strict-origin-when-cross-origin` is absent.

---

## 4. Priority Action Checklist

| Priority | Action Item | Expected Impact |
| :---: | :--- | :--- |
| **P0** | Fix `PHPSESSID` session leak in PixelYourSite / WordPress to enable FlyingPress & Hostinger CDN edge caching. | Drops TTFB from 520ms to <50ms (10x faster page load). |
| **P0** | Add `Course`, `FAQPage`, and complete `Organization` JSON-LD schemas. | Qualifies for Google Rich Cards and AI Search citations (Perplexity/ChatGPT). |
| **P1** | Replace 200x200 `og:image` with a high-resolution 1200x630 banner for WhatsApp / Social shares. | Fixes broken/small social media previews. |
| **P1** | Add native `loading="lazy"` and convert remaining 20 images to WebP/AVIF. | Reduces initial payload by 1.5MB - 3MB on mobile. |
| **P1** | Add security headers (`HSTS`, `X-Frame-Options`, `nosniff`) in `.htaccess` / hPanel and hide `X-Powered-By`. | Protects against clickjacking and server fingerprinting. |
| **P2** | Redirect `/best-pilot-training-in-india-2/` to a clean canonical slug. | Consolidates SEO page rank. |
| **P2** | Create `/llms.txt` with academy courses, fee structure, DGCA licensing details, and contact info. | Direct entity indexing in modern AI engines. |
