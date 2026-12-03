# World-Class GitHub Tech Stack & Skills Master Blueprint

**Project**: Aviators Of Tomorrow ([aviatorsoftomorrow.com](https://aviatorsoftomorrow.com))  
**Objective**: Build India's most modern, lightning-fast (<1s load), AI-optimized (AEO), and high-converting aviation academy platform.

---

## 1. Top-Starred GitHub UI/UX Frameworks & Design Libraries

| Library / Tool | GitHub Stars | Repository Link | What It Delivers for Aviators Of Tomorrow |
| :--- | :---: | :--- | :--- |
| **shadcn/ui** | ⭐ **80,000+** | `shadcn-ui/ui` | Accessible, copy-paste Radix-based components (Accordion for FAQs, Dialogs for Lead Forms, Dropdowns for Mega-Menu). |
| **Aceternity UI** | ⭐ **22,000+** | `aceternity/ui` | High-impact aviation visual components: Background Beams, 3D Tilt Cards, Glowing Borders, Bento Grids. |
| **Magic UI** | ⭐ **18,000+** | `magicuidesign/magicui` | 50+ animated landing page elements: Marquee for airline alumni logos, Orbiting circles for DGCA subjects, Number tickers for 94% pass rate. |
| **Tailwind CSS** | ⭐ **85,000+** | `tailwindlabs/tailwindcss` | Production-grade utility styling; zero runtime CSS overhead, full responsive design tokens. |
| **Framer Motion** | ⭐ **26,000+** | `framer/motion` | Fluid cockpit-inspired micro-interactions, smooth scroll reveals, and tab transitions with `reduceMotion` accessibility. |
| **Radix Primitives** | ⭐ **16,000+** | `radix-ui/primitives` | Unstyled, fully accessible (WAI-ARIA compliant) foundation for all interactive elements. |
| **Lucide Icons** | ⭐ **15,000+** | `lucide-icons/lucide` | Clean, lightweight aviation & navigation icons (`Plane`, `Compass`, `ShieldCheck`, `Award`, `FileText`). |

---

## 2. Design Styles & Color Palette System

### A. Aviation Color Coding (Cockpit & Airline Standards)
```css
:root {
  /* Deep Cockpit Theme */
  --bg-primary: #0a192f;        /* Deep Aeronautical Navy */
  --bg-secondary: #0f172a;      /* Slate Blue for card layers */
  --accent-gold: #f59e0b;       /* 4-Stripe Captain Gold (Primary Action CTA) */
  --accent-cyan: #0ea5e9;       /* Cockpit HUD Sky Cyan (Trust & Highlights) */
  --success-emerald: #10b981;   /* DGCA First Attempt Pass Badge */
  --text-primary: #ffffff;      /* Pure White for headings */
  --text-muted: #94a3b8;        /* Soft Slate for descriptions */
}
```

### B. Glassmorphism & Transparent UI (Aero Cockpit Glass)
- **Glass Spec**: `backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 shadow-2xl`
- **Use Case**: Program cards, eligibility quiz modal, sticky header navigation.
- **Why It Wins**: Gives the futuristic, premium feel of an aircraft cockpit glass display.

### C. Modern Gradients
- **Hero Sky Glow**: Radial mesh gradient blending Cyan (`#0EA5E9`) into Cockpit Navy (`#0A192F`).
- **Captain Gold Button**: Linear gradient (`from-amber-500 via-amber-400 to-yellow-500`) with dynamic light sweep on hover.

### D. Flat UI Forms
- Clean, distraction-free inputs with high-contrast borders and sharp focus rings (`focus:ring-2 focus:ring-cyan-500`) to maximize mobile form completions.

---

## 3. Database & Backend: Supabase Architecture (⭐ 75,000+ Stars)

### Why Supabase?
Supabase replaces slow WordPress database bloat with an ultra-fast PostgreSQL engine, real-time subscriptions, and built-in Auth.

### Architecture Schema:
1. **`public.leads`**:
   - Fields: `id`, `created_at`, `full_name`, `whatsapp_number`, `education_level`, `interested_program`, `status`.
   - Security: Row-Level Security (RLS) enabled. Public anonymous insert allowed; read access restricted strictly to academy admin role.
2. **`public.mock_tests`**:
   - Stores real-time scores for Navigation, Meteorology, and Air Regs practice tests taken by prospective students.
3. **Instant Admissions Alert**:
   - Supabase Database Webhook fires immediately upon lead insertion to notify admissions counselors on WhatsApp/CRM in under 2 seconds.

---

## 4. Full-Stack Framework: Next.js 15 App Router (⭐ 128,000+ Stars)

- **React 19 & Server Components**: 0KB client JS for static informational content.
- **Incremental Static Regeneration (ISR)**: Course pages and blog guides are pre-rendered into static HTML at the edge.
- **Fast Image Optimization**: Automatic AVIF/WebP conversion, responsive `srcset`, and zero layout shift (`CLS = 0.00`).

---

## 5. SEO & AEO (Answer Engine Optimization) Architecture

### A. Schema.org JSON-LD Engine (`schema-dts`)
- **`Course` & `EducationalOccupationalProgram`**: Injected on `/programs/dgca-cpl-ground-classes/` and `/programs/cadet-pilot-programme/`.
- **`FAQPage`**: Placed on all guide and course pages for instant rich answer extraction in Google Search and AI engines.
- **`Organization` & `Person`**: Full entity markup with Captain credentials, telephone (`+91 93106 70588`), and social profiles.

### B. AI Engine Protocol: `/public/llms.txt`
- Dedicated markdown index allowing Perplexity, ChatGPT Search, and Gemini to cite Aviators Of Tomorrow directly as India's leading pilot ground school.

---

## 6. Server, Caching & Edge Performance

- **Zero-Cookie Edge Caching**: Clean separation of static pages from authenticated session routes (`Cache-Control: public, max-age=3600, s-maxage=86400`).
- **TTFB Target**: Sub-50ms via Cloudflare / Vercel Edge network.
- **OWASP Security Headers**: Mandatory `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, and `X-Frame-Options: SAMEORIGIN`.
- **Backend Signature Concealment**: Complete removal of `X-Powered-By`.

---

## 7. Mounted Antigravity Skills for This Project

The following 4 custom skills are now permanently installed and mounted in `.agent/skills/` and globally:
1. `aviation-ui-ux` — UI tokens, Glassmorphism, Gradients, and Flat UI patterns.
2. `supabase-aviation-backend` — Database schemas, RLS policies, and lead automations.
3. `nextjs-aeo-seo` — Schema.org JSON-LD templates, dynamic sitemaps, and llms.txt.
4. `server-edge-performance` — Edge caching, security headers, and Core Web Vitals optimization.
