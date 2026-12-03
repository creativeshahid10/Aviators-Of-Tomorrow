import {
  CORE_PROGRAMS,
  FACULTY_PROFILES,
  HOMEPAGE_FAQS,
  getProgramBySlug,
} from '@/data/catalog'
import { createStatelessServerClient } from '@/lib/supabase/admin'
import type { AviationProgram, FaqEntry } from '@/types/aviation'

/**
 * Fetches published programs from Supabase CMS when configured,
 * falling back seamlessly to the local typed catalog for static edge speed.
 */
export async function listPrograms(): Promise<AviationProgram[]> {
  const supabase = createStatelessServerClient()
  if (!supabase) return CORE_PROGRAMS

  try {
    const { data, error } = await supabase
      .from('programs')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })

    if (error || !data || data.length === 0) {
      return CORE_PROGRAMS
    }

    const mappedRows = data.map((row) => {
      const localMatch = getProgramBySlug(row.slug)
      const isFlagshipCpl = row.slug === 'dgca-cpl-ground-classes'

      return {
        slug: row.slug,
        path: `/programs/${row.slug}`,
        category: row.category,
        title: row.title,
        shortTitle: row.short_title,
        metaTitle: localMatch?.metaTitle ?? `${row.title} | Aviators Of Tomorrow`,
        metaDescription: localMatch?.metaDescription ?? row.tagline,
        tagline: isFlagshipCpl && localMatch ? localMatch.tagline : row.tagline,
        directAnswer: isFlagshipCpl && localMatch ? localMatch.directAnswer : row.direct_answer,
        duration: row.duration,
        mode: row.mode,
        nextBatch: row.next_batch_date,
        examTarget: localMatch?.examTarget ?? 'DGCA Examination',
        passingMark: localMatch?.passingMark ?? '70%',
        highlights:
          isFlagshipCpl && localMatch
            ? localMatch.highlights
            : Array.isArray(row.highlights)
              ? row.highlights.filter((item): item is string => typeof item === 'string')
              : localMatch?.highlights ?? [],
        modules: Array.isArray(row.modules)
          ? (row.modules as unknown as AviationProgram['modules'])
          : localMatch?.modules ?? [],
        faqs: localMatch?.faqs ?? [],
        leadInstructorId: localMatch?.leadInstructorId ?? FACULTY_PROFILES[0].id,
      }
    })

    const bySlug = new Map(mappedRows.map((item) => [item.slug, item]))
    const mergedCore = CORE_PROGRAMS.map((base) => bySlug.get(base.slug) ?? base)
    const coreSlugs = new Set(CORE_PROGRAMS.map((item) => item.slug))
    const extraCmsPrograms = mappedRows.filter((item) => !coreSlugs.has(item.slug))

    return [...mergedCore, ...extraCmsPrograms]
  } catch {
    return CORE_PROGRAMS
  }
}

export async function listPageFaqs(pageSlug = '/'): Promise<FaqEntry[]> {
  const supabase = createStatelessServerClient()
  if (!supabase) return HOMEPAGE_FAQS

  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('question, answer')
      .eq('page_slug', pageSlug)
      .eq('is_published', true)
      .order('sort_order', { ascending: true })

    if (error || !data || data.length === 0) {
      return HOMEPAGE_FAQS
    }

    return data
  } catch {
    return HOMEPAGE_FAQS
  }
}
