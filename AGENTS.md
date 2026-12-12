# Aviators Of Tomorrow — Project Operating Rules & Guardrails

## 1. Project Invariants & Strict Guardrails

### A. UI/UX & Design Guardrails (Aviation Theme)
- **Palette Enforcement**:
  - Primary Cockpit Navy: `#0A192F` / `#0F172A`
  - High-Intent Gold CTA: `#F59E0B`
  - Sky Cyan Accent: `#0EA5E9`
  - Text: High contrast only (WCAG AAA compliant; contrast ratio >= 7:1).
- **Design Style**:
  - Glassmorphic Cards: `backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 shadow-2xl rounded-2xl`
  - Flat UI Form Inputs with clean focus rings (`focus:ring-2 focus:ring-cyan-500`).
  - Smooth Framer Motion transitions with `reducedMotion` support.
- **WARNING TRIGGER**: If any code introduces low contrast, clumsy layout shifts, or missing mobile touch targets (<48px), halt and warn immediately.

### B. Database & Supabase Guardrails
- **Backend**: Supabase PostgreSQL with strict Row-Level Security (RLS).
- **Lead Capture**: Every form (Eligibility Quiz, Demo Booking, Syllabus Download) must insert into `public.leads` with sanitized phone numbers (`+91XXXXXXXXXX`).
- **SECURITY WARNING TRIGGER**: Never expose Supabase `service_role` key in frontend client bundles. Always use public `anon` key with RLS policies.

### C. AEO & SEO Guardrails
- **Every Program Page**: Must have `Course` and `EducationalOccupationalProgram` JSON-LD schema.
- **Every FAQ Block**: Must have `FAQPage` JSON-LD schema.
- **OpenGraph**: Must have `1200x630 px` OG image.
- **LLM Readiness**: Maintain `/public/llms.txt` for AI search crawlers (Perplexity, ChatGPT, Gemini).
- **WARNING TRIGGER**: Never create duplicate slugs (e.g., `-2`) or missing canonical links.

### D. Server & Performance Guardrails
- **Zero Session Cookies on Public Pages**: Never set `PHPSESSID` or auth cookies on static or public informational pages.
- **Image Optimization**: All images must be WebP/AVIF with explicit `width`, `height`, and descriptive `alt` tags.
- **Security Headers**: Always enforce `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, and `X-Frame-Options: SAMEORIGIN`.

### E. Mandatory Video SEO & Quality Gate (Before Any Video Upload or Final Git Push)
- **Compression & Poster**: Every new video MUST be compressed to web-optimized H.264 (`+faststart`, 3–5 MB desktop, 1.5–2.5 MB mobile) with a dedicated WebP poster thumbnail (`< 60 KB`).
- **Decoded Subtitles (`.vtt`)**: Every video MUST have its spoken audio decoded/transcribed into a WebVTT (`.vtt`) file under `/public/videos/` and wired via `<track kind="captions" ... />`.
- **VideoObject Schema & Sitemap**: Every page embedding a video MUST include `VideoObject` JSON-LD (`name`, `description`, `thumbnailUrl`, `uploadDate`, `duration`, `contentUrl`, `transcript`, and `Clip` Key Moments) and be listed in `/video-sitemap.xml` for Google Search Console.

---

## 2. Active Skills Mounted for this Project
- `aviation-ui-ux`: Glassmorphism, Gradients, Flat UI, Aviation tokens, Aceternity/Framer patterns.
- `supabase-aviation-backend`: Postgres tables, RLS policies, Auth, Real-time lead notifications.
- `nextjs-aeo-seo`: Next.js 15 App Router metadata, Schema.org JSON-LD templates, llms.txt.
- `server-edge-performance`: Sub-50ms edge caching, OWASP security headers, Core Web Vitals.
