# Aviators Of Tomorrow — System Architecture & Modular Roadmap

**Last Updated**: 26 November 2026  
**Workspace**: `h:\Aviators Of Tomorrow`  
**Stack**: Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS + Supabase (PostgreSQL + RLS) + Dograh Voice AI

---

## 1. Modular Development Roadmap (5 Phases)

### Phase 1: Foundational Architecture & System Setup (Completed)
- **Next.js 15 App Router + React 19 + Strict TypeScript** initialized with `@/*` path mapping.
- **Aviation Design Tokens**: Cockpit Navy (`#0A192F`), Aero Deep Blue (`#0F172A`), Captain Gold (`#F59E0B`), Sky Cyan (`#0EA5E9`), Altimeter Emerald (`#10B981`) configured in `tailwind.config.ts` and `src/app/globals.css`.
- **Edge Security & Performance (`next.config.mjs`)**:
  - `poweredByHeader: false`
  - OWASP headers (`HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`)
  - Public route caching headers (`s-maxage=86400`, zero session cookies on public pages)
  - 301 Permanent Redirects for legacy cannibalizing slugs (`/best-pilot-training-in-india-2`, `/best-pilot-training-institute-in-india`, `/pilot-training-institute`)
  - AVIF/WebP image optimization + Dynamic 1200x630 OpenGraph image generator (`src/app/opengraph-image.tsx`).
- **Supabase Backend & Admin CMS Schema (`supabase/migrations/001_initial_schema.sql`)**:
  - `public.leads` (Eligibility Quiz, Demo Class, Syllabus PDF, Voice Calls, E.164 `+91XXXXXXXXXX` regex validation)
  - `public.mock_tests` (Nav, Met, Air Regs scores with auto-computed `percentage`)
  - `public.programs`, `public.batches`, `public.faqs` (CMS-editable tables so staff can update batch dates, fees, and FAQs via Admin Dashboard without touching code)
  - Strict Row-Level Security (RLS): Anonymous users can only `INSERT` leads/mock tests and `SELECT` published catalog items; only `aot_admin` authenticated staff can read/update leads or modify CMS tables.
- **API Endpoints & Webhooks**:
  - `POST /api/leads`: Phone sanitization (`+91XXXXXXXXXX`), Supabase insert, optional instant admissions webhook alert.
  - `POST /api/mock-tests`: Persists CBT mock test scores.
  - `POST /api/webhooks/dograh-call`: Receives Dograh AI Voice Agent call summaries & caller leads.
  - `GET /api/health`: Verifies runtime environment readiness.
- **AEO / GEO & SEO Core**:
  - Type-safe `schema-dts` JSON-LD generators (`EducationalOrganization`, `Course`, `FAQPage`, `Person`, `BreadcrumbList`) in `src/lib/seo/schema.ts`.
  - Dynamic `sitemap.ts`, `robots.ts`, and `public/llms.txt`.

### Phase 2: Global UI System & Layout Shell (Completed)
- **Aviation Glassmorphic UI Kit (`src/components/ui/`)**:
  - `GlassCard`: Cockpit glassmorphism (`backdrop-blur-xl bg-slate-900/60 border-slate-700/50`) with interactive cyan/gold/emerald hover glow.
  - `GoldCtaButton`: High-intent Captain Gold gradient CTA (`slate-950` text on `amber-400/500`, `min-h-[48px]`, `motion-reduce:hidden` shimmer).
  - `FlatInput`: Accessible Flat UI input (`min-h-[48px]`, `focus:ring-2 focus:ring-cyan-500`, AAA contrast).
  - `SectionHeading` & `Breadcrumbs`: AEO-ready headings and breadcrumb navigation (`BreadcrumbList` JSON-LD enabled).
  - `MotionProvider`: Global Framer Motion `<MotionConfig reducedMotion="user">` wrapper.
- **Global Navigation & Layout Shell (`src/components/layout/`)**:
  - `TopUtilityBar`: Delhi NCR & Live Online centers, helpline (`+91 93106 70588`), 94% Pass Rate highlight, Eligibility Quiz shortcut.
  - `Header` + `MobileNavDrawer`: Sticky glass navbar with 3-column Programs mega-menu, Pilot Guide dropdown, "Talk to Pilot Counselor" voice trigger, Book Free Demo CTA, and accessible mobile accordion drawer.
  - `MobileStickyBar`: Fixed mobile bottom action bar (`Call Now` | `WhatsApp` | `Free Demo`) with safe-area padding and `min-h-[48px]` touch targets.
  - `Footer`: Centers, canonical program/guide/city links, interactive tools, `sitemap.xml`, `llms.txt`, and `robots.txt`.
- **Dograh 24/7 AI Voice Integration (`src/components/voice/DograhVoiceWidget.tsx`)**:
  - Conditionally loads `https://app.dograh.com/widget/v1.js` only when a real `NEXT_PUBLIC_DOGRAH_AGENT_ID` is configured (skips placeholder IDs cleanly).
  - Provides floating Counselor trigger + accessible Glassmorphic Voice Desk fallback drawer wired to `POST /api/leads`.
- **Root Layout & Zero-Cookie Compliance**: Wired into `src/app/layout.tsx` and previewed in `src/app/page.tsx` with WCAG AAA contrast (`>= 7:1` via `slate-100`/`slate-200`/`sky-300`/`amber-300` on dark cockpit backgrounds) and zero session cookies on public routes.

### Phase 3: PixelSquad UI Adaptation, AOT Scholarship & Interactive Homepage (Completed)
- **Official Brand Assets & Authentic Indian Aviation Media (`public/images/`, `public/videos/`)**:
  - Official logo (`aot-logo.webp`, `1080×350`) and icon (`aot-icon.webp`, `300×300`) sourced from `aviatorsoftomorrow.com`.
  - Authentic Indian cadet pilot, cockpit, aircraft apron, and captain portrait photographs converted locally to `.webp` (`mentor-captain.webp`, `student-cadet-1/2/3.webp`, `mega-*.webp`, `bento-*.webp`).
  - PixelSquad placeholder showcase videos (`hero-showcase.mp4`, `hero-showcase-mobile.mp4`, `flagship-showcase.mp4`) integrated with custom Play/Pause, Unmute/Mute, Replay, and Full-Screen controls.
- **PixelSquad-Inspired Light Canvas + Dark Cockpit Bento UI (`src/components/layout/`, `src/components/home/`, `src/components/voice/`)**:
  - Single-row sticky white glass `Header` with Official AOT logo, 5-card visual hover/click `Programs` Mega-Menu, `Pilot Guide` dropdown, and preserved `GoldCtaButton` hover shimmer animation.
  - `HeroSection`: Asymmetric editorial + video stage, 3-KPI trust strip (`30+ Yrs` Airline Exp., `98%+` Success Track, `4.9` Google Rating), floating `Capt. Rohit` AI Counselor widget with suggested questions, and Career Guidance bar.
  - `CoursesShowcase`: 5-card horizontal program strip with pastel radial corner glows.
  - `FlagshipCourseBlock`: Dark `#0A192F` showcase block for 6-subject DGCA CPL + 20 Hrs Simulator programme (`₹2,90,000` base fee / from `₹2,20,000` after Class XII scholarship).
  - `ScholarshipAndWhyChoose`: Sticky-left + 4×2 grid + official **AOT Progressive Scholarship 2026–2027** table (`₹40,000–₹70,000` immediate Class XII admission waiver, Stage 2 90%+ DGCA criteria, Stage 3 100% flight-training sponsorship with accommodation & meals).
  - `ConversionToolsSection`: 60-Second Eligibility Quiz (`POST /api/leads`), Scholarship & CPL Budget Calculator, and Free DGCA Mock Simulator (`POST /api/mock-tests`).
  - `MentorCredibilityBento`: Dark 3-column Commander Bento (`30+ Yrs`, `100,000+` consolidated flight hours, airline targets, `Person` JSON-LD).
  - `AirlineMarquee`, `CampusBentoGrid` (asymmetric `2:1 / 1:2` filterable gallery), `ReviewsCarousel` (10 verified Google reviews), `FaqSection` (`FAQPage` JSON-LD), and `PreFooterBanner` (`#book-demo` lead form + preserved `GoldCtaButton`).
- **Verified Contact & Campus Details**: `D-406, Ramphal Chowk, Sector 7 Dwarka, New Delhi 110077`, `+91 93106 70588`, `+91 88001 01111`, `info@aotcrew.com`.
- **Supabase Status**: Dedicated project (`svukegttepwwvulifizo.supabase.co`) configured in `.env.local`; all 5 tables and RLS policies verified live.

### Phase 4: Authority Program, Pilot Guide, City Catalog & Email Alerts (Completed)
- **Built App Router Authority Pages (37/37 Static/SSG Routes Built Cleanly)**:
  - **Program Directory & 13 Course Detail Pages** (`/programs`, `/programs/[slug]`): All DGCA Ground Subjects (Navigation, Meteorology, Air Regulations, Technical General, Technical Specific, WPC RTR(A)), Airline Cadet tracks (IndiGo, Air India, Akasa CPP, ADAPT/COMPASS/CUT-E), Foreign CPL Conversion, and ATPL Theory — backed by `listPrograms()` Supabase-merged fallback (`src/lib/data/programs.ts`).
  - **Pilot Guide Directory & 5 Career Guide Pages** (`/pilot-guide`, `/pilot-guide/[slug]`): India Pilot Roadmap, DGCA Class 1 & 2 Medicals, DGCA Computer Number, NIOS Non-PCM Eligibility, and Pilot Salary 2026.
  - **6 Pan-India City Landing Pages** (`/[city]` with `dynamicParams = false`): Delhi NCR (`/pilot-training-in-delhi`), Mumbai & Pune, Bangalore & Hyderabad, Jaipur, Chandigarh, and Chennai.
  - **Admissions Contact Hub** (`/contact`): Verified Dwarka Sector 7 campus (`D-406, Ramphal Chowk, Sector 7 Dwarka, New Delhi 110077`), direct helplines, and interactive counselor lead form.
- **AEO / SEO / GEO & Schema Coverage (`src/lib/seo/schema.ts`, `src/lib/seo/metadata.ts`, `public/llms.txt`)**:
  - `Course`, `EducationalOccupationalProgram`, `FAQPage`, `BreadcrumbList`, `Person`, and `EducationalOrganization` JSON-LD across program/guide/city routes.
  - Strictly clamped `<= 60` char `<title>` HTML, `<= 155` char meta descriptions, self-referencing canonicals, deduplicated `sitemap.ts`, and updated `/public/llms.txt` (`₹2,90,000` fee, `₹40,000–₹70,000` Class XII scholarship tiers, 6 DGCA subjects, 20 hrs simulator, 10-student micro batches, `98%+` success track).
- **Email & Lead Routing Scope Decision**:
  - Added server-only Resend email alert helper (`src/lib/email/sendLeadAlert.ts`) wired into `POST /api/leads` and `POST /api/webhooks/dograh-call` (activates automatically once `RESEND_API_KEY` + `LEAD_ALERT_TO_EMAIL` are added to `.env.local`).
  - Protected `/admin` CMS and fee management modules intentionally skipped per user scope (`public.leads` persisted in Supabase + email alert webhook ready).

### Phase 5: Security Audit, Core Web Vitals & Deployment Verification
- Full security & RLS verification, Lighthouse CWV check (`CLS 0.00`, `TTFB <50ms`), and Hostinger / Edge deployment setup.

---

## 2. Backend Strategy: Supabase vs. Custom Self-Hosted Backend

| Requirement | **Recommended: Next.js Server APIs + Supabase PostgreSQL** | **Alternative: 100% Self-Hosted Custom Node/VPS DB** |
| :--- | :--- | :--- |
| **Ownership & Control** | Dedicated PostgreSQL database (100% SQL data ownership, exportable anytime). | Dedicated PostgreSQL/MySQL on your own VPS. |
| **Admin Editing (Update/Modify)** | Built-in Auth + Admin Panel (`/admin`) lets you update courses, batch dates, fees, FAQs, and lead status live. | Requires building & maintaining custom Auth, session tokens, backups, and RBAC from scratch. |
| **Security (RLS)** | Database-level Row-Level Security guarantees zero public lead leaks. | Application-layer auth checks only (higher maintenance burden). |
| **Speed & Hosting Cost** | Public pages cache at edge (<50ms TTFB) while forms/admin stay dynamic; free/low-cost start. | Requires 24/7 VPS/Node server + managed DB backups. |

---

## 3. Action Items Required From Your Side
1. **Confirm Backend Choice**: Confirm dedicated Supabase PostgreSQL (recommended, already in project blueprint) vs. self-hosted VPS database.
2. **Create Dedicated Supabase Project**: Create a fresh Supabase project for Aviators Of Tomorrow (separate from any other business databases) and provide `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` for `.env.local`.
3. **Dograh AI Voice Agent Credentials**: Confirm if Dograh (`app.dograh.com`) agent ID (`NEXT_PUBLIC_DOGRAH_AGENT_ID`) is ready or should be added later in Phase 2/3.
4. **Course Fees & Batch Confirmations**: Confirm whether exact course fees (`fee_inr`) should be displayed publicly or kept "Request Fee Structure via WhatsApp", and share real Instructor names/photos/video URLs for Phase 3/4.
