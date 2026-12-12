# Aviators Of Tomorrow — Exact URLs vs 301 Redirect URLs

Quick reference comparing `https://aviatorsoftomorrow.com/` live URLs with the new Next.js codebase (`h:\Aviators Of Tomorrow`).

---

## 1. Exact Same URLs (No Redirect Needed — Direct Routes)

| # | Live Website URL | New Website URL |
| --- | --- | --- |
| 1 | `/` | `/` |
| 2 | `/airline-preparation-classes/` | `/airline-preparation-classes` |
| 3 | `/blogs/` | `/blogs` |
| 4 | `/contact/` | `/contact` |
| 5 | `/disclaimer/` | `/disclaimer` |
| 6 | `/jobs/` | `/jobs` |
| 7 | `/payments/` | `/payments` |
| 8 | `/pilot-training-in-delhi/` | `/pilot-training-in-delhi` |
| 9 | `/privacy-policy/` | `/privacy-policy` |
| 10 | `/refund-policy/` | `/refund-policy` |

---

## 2. 301 Permanent Redirects (Old Live URL → New Clean URL)

### A. Courses, Medical, Legal & City Pages (`18` Pages)
| # | Old Live URL | Redirects To (301) |
| --- | --- | --- |
| 1 | `/commercial-pilot-license-cpl/` | `/programs/dgca-cpl-ground-classes` |
| 2 | `/commercial-pilot-license/` | `/programs/dgca-cpl-ground-classes` |
| 3 | `/airline-transport-pilot-license/` | `/programs/atpl-ground-classes` |
| 4 | `/cadet-pilot-programme/` | `/programs/air-india-cadet-programme` |
| 5 | `/aircraft-type-rating/` | `/programs/type-rating-prep` |
| 6 | `/dgca-class-1-medical/` | `/pilot-guide/dgca-class-1-medical` |
| 7 | `/dgca-class-2-medical/` | `/pilot-guide/dgca-class-2-medical` |
| 8 | `/dgca-computer-number-application-assistance/` | `/pilot-guide/dgca-computer-number` |
| 9 | `/how-to-become-a-pilot-after-12th/` | `/pilot-guide/how-to-become-a-pilot-in-india` |
| 10 | `/how-to-become-a-pilot-after-12th-complete-guide/` | `/pilot-guide/how-to-become-a-pilot-in-india` |
| 11 | `/free-pilot-career-counselling/` | `/book-free-counseling` |
| 12 | `/aviators-of-tomorrow-reviews/` | `/student-results-hall-of-fame` |
| 13 | `/about-us-best-pilot-training-institute/` | `/about-us` |
| 14 | `/terms-of-service/` | `/terms-and-conditions` |
| 16 | `/aviators-of-tomorrow-dehradun/` | `/pilot-training-in-delhi` |
| 17 | `/best-pilot-training-in-dehradun/` | `/pilot-training-in-delhi` |
| 18 | `/best-pilot-training-in-india-2/` | `/programs/dgca-cpl-ground-classes` |
| 19 | `/best-pilot-training-institute-in-india/` | `/` |
| 20 | `/pilot-training-institute/` | `/programs/dgca-cpl-ground-classes` |

### B. All 85 Live WordPress Blogs (`post-sitemap.xml`)
- Every old root blog URL (`/<blog-slug>/`, all **85** posts) automatically **301 redirects** in `next.config.mjs` to `/blogs/<blog-slug>` (with all 85 original featured images in `public/images/blogs/`).

---

## 3. Excluded URLs (Intentionally Removed per Owner)
- `/akasa-cpp/` — Removed per owner request.
- `/thank-you/` — Legacy WordPress form confirmation page, skipped per owner request.
