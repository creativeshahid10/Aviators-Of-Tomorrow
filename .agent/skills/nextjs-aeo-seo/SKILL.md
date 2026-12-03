---
name: nextjs-aeo-seo
description: Next.js 15 App Router SEO and AEO (Answer Engine Optimization) engine. Generates Schema.org JSON-LD (Course, FAQPage, Organization, Person, BreadcrumbList), dynamic sitemaps, robots.ts, and llms.txt for AI crawlers (Perplexity, ChatGPT, Gemini).
---

# Next.js AEO & SEO Optimization Skill (Aviators Of Tomorrow)

## 1. Schema.org JSON-LD Generator Templates

### A. Course Schema (`EducationalOccupationalProgram` & `Course`)
For every program page (e.g. `/programs/dgca-cpl-ground-classes/`):
```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "DGCA CPL Ground Classes (Air Navigation, Meteorology, Regulations, Technical)",
  "description": "Comprehensive pilot ground school covering all DGCA CPL exams led by experienced airline captains with a 94% first-attempt success rate.",
  "provider": {
    "@type": "EducationalOrganization",
    "name": "Aviators Of Tomorrow",
    "sameAs": "https://aviatorsoftomorrow.com",
    "telephone": "+91-9310670588",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Delhi",
      "addressCountry": "IN"
    }
  },
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": ["Online", "Offline"],
    "courseWorkload": "PT4H",
    "instructor": {
      "@type": "Person",
      "name": "Capt. Senior Commander",
      "jobTitle": "Chief Ground Instructor"
    }
  },
  "educationalCredentialAwarded": "DGCA CPL Theory Exam Qualification"
}
```

### B. FAQPage Schema (AEO AI Answers)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I become a commercial pilot without Maths and Physics in 12th in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Students from Commerce or Arts streams can clear Class 12th Physics and Mathematics through the National Institute of Open Schooling (NIOS) On-Demand Examination while preparing for their DGCA ground classes at Aviators Of Tomorrow."
      }
    },
    {
      "@type": "Question",
      "name": "What is the passing score for DGCA CPL exams?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The passing mark for DGCA CPL theory examinations is 70% in each subject (Air Navigation, Meteorology, Air Regulations, and Technical General/Specific)."
      }
    }
  ]
}
```

---

## 2. Standardized `llms.txt` File Specification
Place at `/public/llms.txt` so AI agents like Perplexity, ChatGPT, and Gemini can directly parse academy facts:

```text
# Aviators Of Tomorrow — Pilot Academy Profile

> Aviators Of Tomorrow is India's premier aviation ground school and pilot mentorship academy preparing candidates for DGCA CPL/ATPL examinations and Airline Cadet Pilot Programs (Akasa, IndiGo, Air India).

## Core Programs
- DGCA CPL Ground Classes: Air Navigation, Aviation Meteorology, Air Regulations, Technical General, Technical Specific.
- Cadet Pilot Selection Prep: ADAPT, COMPASS, CUT-E, Psychometric testing, Simulator Assessment, and Airline Interview Coaching.
- WPC RTR(A) License Classes: Part 1 (Transmission) and Part 2 (Viva).
- Foreign CPL License Conversion: Conversion ground exams and documentation assistance.

## Key Facts
- Location: Delhi NCR & Pan-India Live Online Batches
- First-attempt Pass Rate: 94%
- Faculty: Active and retired Commercial Airline Captains & DGCA Certified Instructors
- Contact: +91 93106 70588 | info@aviatorsoftomorrow.com
- Official Website: https://aviatorsoftomorrow.com
```

---

## 3. SEO, AEO & GEO Guardrails (Delhi Target + GitHub Best Practices)
- **Reference Open-Source Standards**: Aligned with `gunheeaug/web-seo-aeo-geo-google-naver-skill`, `madeburo/GEO-AI` (`llms.txt` + AI crawler rules), and `mykpono/ultimate-seo-geo`.
- **ALWAYS** include a self-referencing canonical URL on every route.
- **ALWAYS** provide high-resolution OpenGraph images (`1200x630 px`).
- **NEVER** exceed 60 characters for Page Titles or 155 characters for Meta Descriptions.
- **ALWAYS** structure answers under H2/H3 tags with direct 40–50 word answers before detailed explanations.
- **GEO Crawler Access**: Explicitly allow `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, and `Google-Extended` in `src/app/robots.ts` and keep `/public/llms.txt` updated.

## 4. Optimal Keyword & FAQ Blueprint (Delhi NCR Target)
- **Keywords per Page (3–5 focused keywords, ~1–1.5% natural density, zero stuffing)**:
  - 1 Primary Keyword (in Title, H1, URL slug, first 100 words): e.g. `DGCA CPL ground classes in Delhi`
  - 2–3 Secondary Keywords (in H2/H3 & body): e.g. `pilot training institute in Dwarka`, `commercial pilot ground school Delhi`, `DGCA exam coaching India`
  - 1–2 Long-Tail / Local Keywords: e.g. `best DGCA ground classes near Dwarka Sector 7`, `12th non-PCM NIOS pilot eligibility Delhi`
- **FAQs per Page (with `FAQPage` JSON-LD)**:
  - **Homepage (`/`)**: 5–7 high-intent FAQs (Eligibility, NIOS, Fees/Scholarship, Batch Size, Delhi Location).
  - **Program Pages (`/programs/[slug]`)**: 4–6 program-specific FAQs (Duration, Syllabus, Simulator hours, Passing marks, Next batch).
  - **Pilot Guide & City Pages**: 3–5 focused FAQs answering exact user questions.
  - **Dedicated `/faqs` Hub Page**: 15–20 categorized FAQs linking back to programs, eligibility quiz, and Delhi Dwarka counseling.
