import { ArrowRight, CheckCircle2, Compass, GraduationCap } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SimulatorGuideHero } from '@/components/programs/SimulatorGuideHero'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CORE_PROGRAMS, PILOT_GUIDES, getGuideBySlug } from '@/data/catalog'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { buildGuideArticleSchema } from '@/lib/seo/schema'

export const dynamicParams = false

export function generateStaticParams() {
  return PILOT_GUIDES.map((guide) => ({ slug: guide.slug }))
}

interface PilotGuideDetailProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PilotGuideDetailProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) return {}

  return buildRouteMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: guide.path,
  })
}

export default async function PilotGuideDetailPage({ params }: PilotGuideDetailProps) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) {
    notFound()
  }

  const siblingGuides = PILOT_GUIDES.filter((item) => item.slug !== guide.slug).slice(0, 3)
  const topPrograms = CORE_PROGRAMS.slice(0, 3)

  return (
    <>
      <JsonLd data={buildGuideArticleSchema(guide)} />
      {guide.slug === 'flight-simulator-training-cpl' ? (
        <SimulatorGuideHero guide={guide} />
      ) : (
        <section className="relative overflow-x-hidden border-b border-slate-200/80 bg-white pb-12 pt-20 text-cockpit-navy sm:pb-16 md:pt-24 lg:pt-[108px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(14,165,233,0.09),rgba(245,158,11,0.05)_42%,transparent_72%)]"
          />
          <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              tone="light"
              items={[
                { name: 'Home', path: '/' },
                { name: 'Pilot Guide', path: '/pilot-guide' },
                { name: guide.title, path: guide.path },
              ]}
            />

            <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                  <Compass className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                  AOT OFFICIAL PILOT GUIDANCE • 2027
                </span>

                <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                  {guide.title}
                </h1>

                <p className="text-xs font-semibold text-slate-600">
                  Reviewed by <span className="text-cockpit-navy">Airline Captains &amp; Ground Team</span> • Updated December 2026
                </p>

                {/* AEO Direct Answer Card */}
                <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lg backdrop-blur-md">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                    Direct Answer
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {guide.directAnswer}
                  </p>
                </div>

                <ProgramActionButtons
                  tone="light"
                  programName="DGCA CPL Ground Classes"
                  voiceQuestion={`Can you explain ${guide.title}?`}
                />
              </div>

              <div className="lg:col-span-5">
                <LeadInquiryForm
                  source={`guide_${guide.slug}`}
                  title="Get Personalized Pilot Roadmap"
                  subtitle="Free 1-on-1 counseling on Class 12 eligibility, NIOS bridge exams, medicals & DGCA ground classes."
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="STEP-BY-STEP CHECKLIST"
            title="Actionable Milestones"
            description="Follow these exact steps verified by Aviators Of Tomorrow Airline Commanders to avoid portal delays or medical surprises."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {guide.keySteps.map((stepItem) => (
              <div
                key={stepItem.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cockpit-navy font-mono text-sm font-black text-amber-300">
                  0{stepItem.step}
                </span>
                <h2 className="mt-4 text-lg font-extrabold text-cockpit-navy">{stepItem.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{stepItem.summary}</p>
              </div>
            ))}
          </div>

          {/* Ground School & Scholarship Callout */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  NEXT TRAINING STEP
                </span>
                <h2 className="text-2xl font-black text-cockpit-navy">
                  Start All 6 DGCA Subjects + 30 Hrs Simulator From ₹2,20,000*
                </h2>
                <p className="text-sm text-slate-700">
                  Base fee ₹2,90,000 with immediate ₹40,000–₹70,000 Class XII scholarship waivers in
                  10-student micro batches (Dwarka Sec 7 Delhi &amp; Pan-India Live Online).
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {topPrograms.map((prog) => (
                  <Link
                    key={prog.slug}
                    href={prog.path}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-bold text-cockpit-navy transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>{prog.shortTitle}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-cockpit-navy">More Pilot Career Guides</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {siblingGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={rel.path}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <p className="text-base font-extrabold text-cockpit-navy group-hover:text-sky-800">
                    {rel.title}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-800">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={guide.faqs}
        title="Guide FAQs"
        description="Clarifications for Class 12 students, Non-PCM candidates, and parents."
      />
    </>
  )
}
