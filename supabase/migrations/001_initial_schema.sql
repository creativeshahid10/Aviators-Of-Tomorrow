-- =============================================================================
-- Aviators Of Tomorrow — Initial PostgreSQL Schema & Row-Level Security (RLS)
-- Database Target: Dedicated Supabase Project (Isolated from unrelated projects)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Leads Table (Eligibility Quiz, Demo Class, Syllabus PDF, Cost Calculator)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
    whatsapp_number TEXT NOT NULL CHECK (whatsapp_number ~ '^\+91[6-9][0-9]{9}$'),
    email TEXT,
    education_level TEXT CHECK (
        education_level IN ('10th', '12th_PCM', '12th_Non_PCM', 'Graduate', 'CPL_Holder', 'Other')
    ),
    interested_program TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'website_homepage',
    utm_source TEXT,
    utm_campaign TEXT,
    notes TEXT,
    metadata JSONB DEFAULT '{}'::jsonb NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (
        status IN ('new', 'contacted', 'demo_scheduled', 'enrolled', 'closed')
    )
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_program ON public.leads (interested_program);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public anonymous lead submission" ON public.leads;
CREATE POLICY "Allow public anonymous lead submission"
    ON public.leads
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow staff to view leads" ON public.leads;
CREATE POLICY "Allow staff to view leads"
    ON public.leads
    FOR SELECT
    TO authenticated
    USING ((auth.jwt() ->> 'role') = 'aot_admin');

DROP POLICY IF EXISTS "Allow staff to update leads" ON public.leads;
CREATE POLICY "Allow staff to update leads"
    ON public.leads
    FOR UPDATE
    TO authenticated
    USING ((auth.jwt() ->> 'role') = 'aot_admin')
    WITH CHECK ((auth.jwt() ->> 'role') = 'aot_admin');

-- -----------------------------------------------------------------------------
-- 2. Mock Test Submissions Table
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.mock_tests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    score INT NOT NULL CHECK (score >= 0),
    total_questions INT NOT NULL CHECK (total_questions > 0 AND score <= total_questions),
    percentage NUMERIC(5,2) GENERATED ALWAYS AS ((score::numeric / total_questions::numeric) * 100) STORED,
    answers JSONB DEFAULT '[]'::jsonb NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mock_tests_subject ON public.mock_tests (subject);
CREATE INDEX IF NOT EXISTS idx_mock_tests_created_at ON public.mock_tests (created_at DESC);

ALTER TABLE public.mock_tests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow test submission" ON public.mock_tests;
CREATE POLICY "Allow test submission"
    ON public.mock_tests
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow staff to view mock tests" ON public.mock_tests;
CREATE POLICY "Allow staff to view mock tests"
    ON public.mock_tests
    FOR SELECT
    TO authenticated
    USING ((auth.jwt() ->> 'role') = 'aot_admin');

-- -----------------------------------------------------------------------------
-- 3. CMS-Managed Dynamic Programs Table (Admin Editable)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.programs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('dgca_ground', 'airline_cadet', 'conversion', 'guidance')),
    title TEXT NOT NULL,
    short_title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    direct_answer TEXT NOT NULL,
    duration TEXT NOT NULL,
    mode TEXT NOT NULL DEFAULT 'Online Live + Offline Delhi',
    next_batch_date TEXT NOT NULL,
    fee_inr INT,
    highlights JSONB DEFAULT '[]'::jsonb NOT NULL,
    modules JSONB DEFAULT '[]'::jsonb NOT NULL,
    is_published BOOLEAN NOT NULL DEFAULT true,
    sort_order INT NOT NULL DEFAULT 0
);

ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published programs" ON public.programs;
CREATE POLICY "Public can read published programs"
    ON public.programs
    FOR SELECT
    TO anon, authenticated
    USING (is_published = true OR (auth.jwt() ->> 'role') = 'aot_admin');

DROP POLICY IF EXISTS "Staff can manage programs" ON public.programs;
CREATE POLICY "Staff can manage programs"
    ON public.programs
    FOR ALL
    TO authenticated
    USING ((auth.jwt() ->> 'role') = 'aot_admin')
    WITH CHECK ((auth.jwt() ->> 'role') = 'aot_admin');

-- -----------------------------------------------------------------------------
-- 4. CMS-Managed Batches & FAQs Tables (Admin Editable)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    program_slug TEXT NOT NULL,
    batch_name TEXT NOT NULL,
    start_date DATE NOT NULL,
    mode TEXT NOT NULL CHECK (mode IN ('Online Live', 'Offline Delhi', 'Hybrid')),
    seats_total INT NOT NULL DEFAULT 25,
    seats_remaining INT NOT NULL DEFAULT 8,
    is_active BOOLEAN NOT NULL DEFAULT true
);

ALTER TABLE public.batches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active batches" ON public.batches;
CREATE POLICY "Public can read active batches"
    ON public.batches
    FOR SELECT
    TO anon, authenticated
    USING (is_active = true OR (auth.jwt() ->> 'role') = 'aot_admin');

DROP POLICY IF EXISTS "Staff can manage batches" ON public.batches;
CREATE POLICY "Staff can manage batches"
    ON public.batches
    FOR ALL
    TO authenticated
    USING ((auth.jwt() ->> 'role') = 'aot_admin')
    WITH CHECK ((auth.jwt() ->> 'role') = 'aot_admin');

CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    page_slug TEXT NOT NULL DEFAULT '/',
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT true
);

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published faqs" ON public.faqs;
CREATE POLICY "Public can read published faqs"
    ON public.faqs
    FOR SELECT
    TO anon, authenticated
    USING (is_published = true OR (auth.jwt() ->> 'role') = 'aot_admin');

DROP POLICY IF EXISTS "Staff can manage faqs" ON public.faqs;
CREATE POLICY "Staff can manage faqs"
    ON public.faqs
    FOR ALL
    TO authenticated
    USING ((auth.jwt() ->> 'role') = 'aot_admin')
    WITH CHECK ((auth.jwt() ->> 'role') = 'aot_admin');

-- -----------------------------------------------------------------------------
-- 5. Updated-At Trigger
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_leads_updated_at ON public.leads;
CREATE TRIGGER trg_leads_updated_at
    BEFORE UPDATE ON public.leads
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_programs_updated_at ON public.programs;
CREATE TRIGGER trg_programs_updated_at
    BEFORE UPDATE ON public.programs
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
