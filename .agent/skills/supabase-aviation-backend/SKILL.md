---
name: supabase-aviation-backend
description: Supabase database architecture, Row-Level Security (RLS) policies, TypeScript types, and server actions for Aviators Of Tomorrow. Covers lead capture, course admissions, mock test portal, and real-time alerts.
---

# Supabase Aviation Backend Skill (Aviators Of Tomorrow)

## 1. Supabase Client Setup (Next.js 15 App Router)

### Server Client (`lib/supabase/server.ts`)
```typescript
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {}
        },
      },
    }
  )
}
```

### Client (`lib/supabase/client.ts`)
```typescript
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

---

## 2. Core Database Schema & RLS Policies (PostgreSQL)

```sql
-- 1. Leads Table (Eligibility Quiz, Demo Class, Syllabus Downloads)
CREATE TABLE public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    full_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    email TEXT,
    education_level TEXT CHECK (education_level IN ('10th', '12th_PCM', '12th_Non_PCM', 'Graduate', 'Other')),
    interested_program TEXT NOT NULL, -- 'CPL Ground', 'Cadet Pilot', 'RTR(A)', 'Conversion'
    source TEXT DEFAULT 'website_homepage',
    utm_source TEXT,
    utm_campaign TEXT,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'demo_scheduled', 'enrolled', 'closed'))
);

-- Enable RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Anonymous users can only INSERT leads
CREATE POLICY "Allow public anonymous lead submission" 
ON public.leads FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

-- Only authenticated admin staff can view leads
CREATE POLICY "Allow staff to view leads" 
ON public.leads FOR SELECT 
TO authenticated 
USING (auth.jwt() ->> 'role' = 'aot_admin');

-- 2. Mock Test Submissions Table
CREATE TABLE public.mock_tests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    subject TEXT NOT NULL, -- 'Air Navigation', 'Meteorology', 'Air Regs'
    score INT NOT NULL,
    total_questions INT NOT NULL,
    percentage NUMERIC(5,2) GENERATED ALWAYS AS ((score::numeric / total_questions::numeric) * 100) STORED
);

ALTER TABLE public.mock_tests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow test submission" 
ON public.mock_tests FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);
```

---

## 3. Realtime Webhook / Notification Trigger
Whenever a new lead is inserted, a Supabase Database Webhook triggers a Discord / Telegram / WhatsApp alert directly to the admissions desk within 2 seconds:
- Function: `on_new_lead_notify`
- Payload: `{ name: full_name, phone: whatsapp_number, program: interested_program }`

---

## 4. Security & Architecture Guardrails
- **NEVER** expose the Supabase `service_role` key in frontend code or client components.
- **ALWAYS** enforce Row-Level Security (RLS) on all tables before production deployment.
- **ALWAYS** sanitize and validate user phone numbers using E.164 format (`+91XXXXXXXXXX`).
