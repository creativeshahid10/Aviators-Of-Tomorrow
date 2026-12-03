import { ArrowUpRight, Award, BookOpen, Clock, GraduationCap, PlaneTakeoff } from 'lucide-react'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { GlassCard } from '@/components/ui/GlassCard'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { HOMEPAGE_FAQS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { listPrograms } from '@/lib/data/programs'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { formatINR } from '@/lib/utils'

export const metadata = buildRouteMetadata({
  title: 'DGCA & Cadet Pilot Programs | Aviators Of Tomorrow',
  description:
    'Explore all 6 DGCA CPL ground subjects, 20 hrs simulator, IndiGo/Air India/Akasa Cadet Prep & WPC RTR(A) classes at Dwarka Sec 7 & Live Online.',
  path: '/programs',
})

const CATEGORY_LABELS = {
  dgca_ground: 'DGCA Ground School & Radio Telephony',
  airline_cadet: 'Airline Cadet Pilot Selection Coaching',
  conversion: 'Foreign License Conversion & Upgrade',
  guidance: 'Pilot Mentorship & Guidance',
} as const

export default async function ProgramsIndexPage() {
  const programs = await listPrograms()
  const grouped = (['dgca_ground', 'airline_cadet', 'conversion'] as const).map((cat) => ({
    key: cat,
    label: CATEGORY_LABELS[cat],
    items: programs.filter((item) => item.category === cat),
  }))

  return (
    <>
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
              { name: 'Programs', path: '/programs' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                10-STUDENT MICRO BATCHES • {SITE_CONFIG.stats.passRate} SUCCESS TRACK
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                DGCA Ground Classes &amp; Airline Cadet Preparation
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Train in focused {SITE_CONFIG.stats.batchSize} batches directly under Airline
                Captains ({SITE_CONFIG.stats.experience} experience) at our Dwarka Sector 7 center
                or via Pan-India two-way Live Online classes. Base 6-subject CPL Ground + 20 hrs
                simulator fee: <strong className="text-cockpit-navy">{formatINR(SITE_CONFIG.scholarship.baseFeeInr)}</strong>{' '}
                with immediate Class XII scholarships up to <strong className="text-emerald-700">₹70,000 off</strong>.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-sky-800">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>6 DGCA Papers</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-cockpit-navy">Nav, Met, Regs, Tech + RTR</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-700">
                    <PlaneTakeoff className="h-4 w-4" aria-hidden="true" />
                    <span>20 Hrs Simulator</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-cockpit-navy">Included in CPL Course</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-700">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Class XII Waiver</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-cockpit-navy">₹40,000–₹70,000 Off</p>
                </div>
              </div>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm source="programs_directory_page" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-[1480px] space-y-14 px-4 sm:px-6 lg:px-8">
          {grouped.map((group) => (
            <div key={group.key} className="space-y-6">
              <SectionHeading
                tone="light"
                eyebrow="CERTIFIED CURRICULUM"
                title={group.label}
              />

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((program) => (
                  <Link
                    key={program.slug}
                    href={program.path}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-900">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{program.duration}</span>
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors group-hover:border-cockpit-navy group-hover:bg-cockpit-navy group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold text-cockpit-navy group-hover:text-slate-900">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {program.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <span className="font-semibold text-slate-700">{program.examTarget}</span>
                      <span className="font-extrabold text-sky-800">View Syllabus →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <GlassCard variant="dark" className="cockpit-grid-pattern bg-cockpit-navy p-6 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  PROGRESSIVE SCHOLARSHIP 2026–2027
                </span>
                <h2 className="text-2xl font-black text-white sm:text-3xl">
                  Base 6-Subject CPL Ground Fee: ₹2,90,000 (From ₹2,20,000 After Class XII Waiver)
                </h2>
                <p className="text-sm leading-relaxed text-slate-200">
                  Score 90%+ in DGCA first attempts to unlock Stage 3 100% flight-training
                  sponsorship (including accommodation &amp; meals backed by written sponsorship deed).
                </p>
              </div>
              <ProgramActionButtons tone="dark" programName="DGCA CPL Ground Classes" />
            </div>
          </GlassCard>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="DGCA & Cadet Program FAQs"
        description="Official eligibility, fee scholarship waivers, and batch scheduling facts."
      />
    </>
  )
}
