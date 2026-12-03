# Aviators Of Tomorrow — Complete 56-Page Inventory & Centralized Theme Summary

**Verified Against Live Production Build (`next start -p 3001`):** 2 December 2026  
**Total Canonical Public Pages Live & Working (HTTP `200`):** **`56` / `56` (`0` Errors)**  
**Branded Downloadable PDF Verified (HTTP `200`):** `/downloads/aot-dgca-cpl-syllabus-2026.pdf` (`%PDF-1.4`)  
**Next.js Build Paths:** `65/65` Static/SSG + API/Feed routes (`0` TypeScript errors, `0` ESLint errors)

---

## 1. Centralized Single-File Theme Color System

All site-wide colors are controlled from one centralized token block in `src/app/globals.css` (`:root` RGB triplets) wired into `tailwind.config.ts` and `src/lib/constants/theme.ts`:
- `--aot-navy-rgb: 10 25 47` (`#0A192F` Cockpit Navy — all inner heroes, dark cards, headings, CTAs)
- `--aot-navy-deep-rgb: 15 23 42` (`#0F172A` Top utility bar & dark panels)
- `--aot-obsidian-rgb: 2 6 23` (`#020617` Global dark footer background)
- `--aot-gold-rgb: 245 158 11` / `--aot-gold-bright-rgb` / `--aot-gold-deep-rgb` (`#F59E0B` primary Gold CTA gradient)
- `--aot-cyan-rgb: 14 165 233` / `--aot-sky-deep-rgb: 3 105 161` / `--aot-emerald-rgb: 16 185 129`
- `--aot-hero-pill-bg`, `--aot-hero-headline-start/mid/end`, `--aot-star-fill`

Changing any RGB triplet inside `src/app/globals.css` immediately updates theme colors across all `56` pages, modals, headers, footers, and buttons consistently.

---

## 2. Complete List of All `56` Live Canonical Public Pages (`56/56 HTTP 200`)

### A. Core Hubs & Institution Pages (`8` Pages)
1. `/`
2. `/programs`
3. `/pilot-guide`
4. `/blogs`
5. `/about-us`
6. `/faculty-and-mentors`
7. `/student-results-hall-of-fame`
8. `/contact`

### B. Standalone Interactive Tools, Counseling & PDF Download Pages (`5` Pages — All Pending IA Pages Built!)
9. `/eligibility-quiz` — Interactive 60-Second Eligibility Quiz (`/api/leads`)
10. `/pilot-guide/pilot-training-cost-calculator` — Interactive Scholarship & CPL Budget Calculator
11. `/free-resources/dgca-mock-test` — Interactive Free DGCA Online Mock Simulator (`/api/mock-tests`)
12. `/free-resources/syllabus-download` — Branded PDF Syllabus & Fee Guide (`/downloads/aot-dgca-cpl-syllabus-2026.pdf`) + Request Form
13. `/book-free-counseling` — 1-on-1 Free Demo & Counseling Reservation

### C. Legal & Governance Pages (`3` Pages)
14. `/privacy-policy`
15. `/terms-and-conditions`
16. `/refund-and-scholarship-policy`

### D. Programs & Courses (`16` Pages under `/programs/[slug]`)
17. `/programs/dgca-cpl-ground-classes`
18. `/programs/dgca-air-navigation`
19. `/programs/dgca-aviation-meteorology`
20. `/programs/dgca-air-regulations`
21. `/programs/dgca-technical-general`
22. `/programs/dgca-technical-specific`
23. `/programs/rtr-aero-classes`
24. `/programs/indigo-cadet-pilot-programme`
25. `/programs/air-india-cadet-programme`
26. `/programs/akasa-cpp`
27. `/programs/spicejet-cadet-pilot-programme`
28. `/programs/cadet-aptitude-test-prep`
29. `/programs/airline-interview-cass-prep`
30. `/programs/foreign-cpl-conversion`
31. `/programs/atpl-ground-classes`
32. `/programs/type-rating-prep`

### E. Pilot Career Guides (`11` Pages under `/pilot-guide/[slug]`)
33. `/pilot-guide/how-to-become-a-pilot-in-india`
34. `/pilot-guide/dgca-class-2-medical`
35. `/pilot-guide/dgca-class-1-medical`
36. `/pilot-guide/dgca-computer-number`
37. `/pilot-guide/nios-pilot-eligibility`
38. `/pilot-guide/pilot-training-after-12th-arts-commerce`
39. `/pilot-guide/pilot-salary-in-india-2026`
40. `/pilot-guide/pilot-training-cost-india-vs-abroad`
41. `/pilot-guide/conventional-cpl-vs-cadet-program`
42. `/pilot-guide/dgca-exam-pattern-and-passing-criteria`
43. `/pilot-guide/flight-simulator-training-cpl`

### F. Pan-India City Hubs (`10` Pages under `/[city]`)
44. `/pilot-training-in-delhi`
45. `/pilot-training-in-mumbai`
46. `/pilot-training-in-bangalore`
47. `/pilot-training-in-jaipur`
48. `/pilot-training-in-chandigarh`
49. `/pilot-training-in-chennai`
50. `/pilot-training-in-hyderabad`
51. `/pilot-training-in-pune`
52. `/pilot-training-in-ahmedabad`
53. `/pilot-training-in-kolkata`

### G. Aviation Blog Articles (`3` Pages under `/blogs/[slug]`)
54. `/blogs/dgca-exam-calendar-strategy-2026`
55. `/blogs/how-to-clear-air-navigation-first-attempt`
56. `/blogs/choosing-flying-school-india-vs-south-africa-2026`

---

## 3. Infrastructure, Feed, API & Pre-Launch Status

- **Live Feeds & Downloads (HTTP `200`):** `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/opengraph-image`, `/downloads/aot-dgca-cpl-syllabus-2026.pdf`, `3` permanent `301` redirects in `next.config.mjs`.
- **Verified APIs & Security (`svukegttepwwvulifizo.supabase.co` + `smtp.hostinger.com:465`):**
  - `GET /api/health` (`200`): `supabaseConfigured: true`, `emailAlertsConfigured: true`, `emailProvider: "smtp"`, `dograhWebhookProtected: true`, `dograhConfigured: false`, `gaConfigured: false`.
  - `POST /api/webhooks/dograh-call`: Returns `401` without `x-dograh-secret` and `200` (`emailSent: true`, `emailProvider: "smtp"`) with valid header.
  - `POST /api/leads`: Returns `200` (`persisted: true`, `emailSent: true`, `emailProvider: "smtp"`). Test rows deleted cleanly afterward.
- **Git & Release Safety:** Local `.git` initialized cleanly (`git check-ignore` verified for `.env.local`, `.next`, `node_modules`); zero commits, zero pushes, and zero remote deploys run.
- **Only External Go-Live Steps Remaining (Account-Side Only):**
  1. Add external `NEXT_PUBLIC_DOGRAH_AGENT_ID` (from `app.dograh.com`) and optional `NEXT_PUBLIC_GA_ID` (`G-...`) when ready (`src/components/analytics/GoogleAnalytics.tsx` activates automatically).
  2. Host/deploy to production domain (`aviatorsoftomorrow.com` + SSL) and submit `sitemap.xml` to Google Search Console when authorized.
