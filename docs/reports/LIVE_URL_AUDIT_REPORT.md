# Live Site vs Next.js Codebase — Full URL Audit Report

**Source Live Site:** `https://aviatorsoftomorrow.com/`  
**Audited:** `page-sitemap.xml` (29 pages) & `post-sitemap.xml` (85 blog posts)  
**Target Codebase:** `h:\Aviators Of Tomorrow`

---

## 1. Summary
| Sitemap | Live Total | Covered (Direct Route or 301 Redirect) | Missing / Notes |
| --- | ---: | ---: | --- |
| `page-sitemap.xml` | 29 | 27 | 2 (`/akasa-cpp`, `/thank-you` — both intentionally skipped per user) |
| `post-sitemap.xml` | 85 | 85 | 0 (`85/85` original images in `public/images/blogs/`) |
| `category-sitemap.xml` | 6 | 0 | Old WP demo categories (`/category/uncategorized`, `/category/energy-efficiency-tips`, etc.) |
| **Total Core Pages + Blogs** | **114** | **112** | **2** |

---

## 2. All 29 Live Pages (`page-sitemap.xml`) Status

| Live URL Path | Status in New Site | Mapped Destination / Notes |
| --- | --- | --- |
| `/` | Direct Route | `/` |
| `/about-us-best-pilot-training-institute/` | 301 Redirect | `/about-us` (Real team + multi-logos synced) |
| `/airline-preparation-classes/` | Direct Route | `/airline-preparation-classes` |
| `/airline-transport-pilot-license/` | 301 Redirect | `/programs/atpl-ground-classes` |
| `/aircraft-type-rating/` | 301 Redirect | `/programs/type-rating-prep` |
| `/akasa-cpp/` | **Missing** | User removed `/programs/akasa-cpp` — recommend 301 redirect to `/airline-preparation-classes` or `/programs` |
| `/aviators-of-tomorrow-dehradun/` | 301 Redirect | `/pilot-training-in-delhi` |
| `/aviators-of-tomorrow-reviews/` | 301 Redirect | `/student-results-hall-of-fame` |
| `/best-pilot-training-in-dehradun/` | 301 Redirect | `/pilot-training-in-delhi` |
| `/best-pilot-training-in-india-2/` | 301 Redirect | `/programs/dgca-cpl-ground-classes` |
| `/best-pilot-training-institute-in-india/` | 301 Redirect | `/` |
| `/blogs/` | Direct Route | `/blogs` (All 85 WP posts + 5 curated posts) |
| `/cadet-pilot-programme/` | 301 Redirect | `/programs/air-india-cadet-programme` |
| `/commercial-pilot-license-cpl/` | 301 Redirect | `/programs/dgca-cpl-ground-classes` |
| `/contact/` | Direct Route | `/contact` |
| `/dgca-class-1-medical/` | 301 Redirect | `/pilot-guide/dgca-class-1-medical` |
| `/dgca-class-2-medical/` | 301 Redirect | `/pilot-guide/dgca-class-2-medical` |
| `/dgca-computer-number-application-assistance/` | 301 Redirect | `/pilot-guide/dgca-computer-number` |
| `/disclaimer/` | Direct Route | `/disclaimer` |
| `/free-pilot-career-counselling/` | 301 Redirect | `/book-free-counseling` |
| `/how-to-become-a-pilot-after-12th/` | 301 Redirect | `/pilot-guide/how-to-become-a-pilot-in-india` |
| `/jobs/` | Direct Route | `/jobs` |
| `/payments/` | Direct Route | `/payments` |
| `/pilot-training-in-delhi/` | Direct Route | `/pilot-training-in-delhi` |
| `/pilot-training-institute/` | 301 Redirect | `/programs/dgca-cpl-ground-classes` |
| `/privacy-policy/` | Direct Route | `/privacy-policy` |
| `/refund-policy/` | 301 Redirect | `/refund-and-scholarship-policy` |
| `/terms-of-service/` | 301 Redirect | `/terms-and-conditions` |
| `/thank-you/` | **Missing** | WordPress form confirmation page — recommend adding `/thank-you` or 301 redirect to `/book-free-counseling` |

---

## 3. All 85 Live Blogs (`post-sitemap.xml`) Status
- **85 / 85** posts migrated into `src/data/wp-blogs.json` with their **85 / 85** original featured images saved under `public/images/blogs/`.
- All **85 / 85** root-level WordPress blog URLs (`/<slug>/`) have automatic **301 permanent redirects** to `/blogs/<slug>` in `next.config.mjs`.

---

## 4. Note on Static Preview vs Production Deployment
- `301` redirects in `next.config.mjs` execute on **Node / Vercel / Hostinger SSR** (`next build` + `next start`).
- On static GitHub Pages (`aot-temp-preview` with `output: 'export'`), Next.js `redirects()` are not executed by GitHub Pages.
