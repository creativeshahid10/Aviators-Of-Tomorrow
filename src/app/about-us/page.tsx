import { Award, CheckCircle2, Compass, GraduationCap, MapPin, ShieldCheck, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { HOMEPAGE_FAQS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { formatINR } from '@/lib/utils'

export const metadata = buildRouteMetadata({
  title: 'About Aviators Of Tomorrow | Dwarka Delhi Ground School',
  description:
    'Learn about Aviators Of Tomorrow Pvt. Ltd. in Dwarka Sector 7 Delhi: 10-student batches, Airline Captains with 35+ yrs experience & 98%+ track.',
  path: '/about-us',
})

const CORE_PILLARS = [
  {
    icon: Users,
    title: 'Strict 10-Student Micro Batches',
    detail:
      'Unlike crowded lecture halls, every DGCA batch caps enrollment at 10 students so every aspirant clears Navigation numericals, METAR charts & ATC calls personally.',
  },
  {
    icon: Award,
    title: '35+ Yrs Commercial Airline Faculty',
    detail:
      'Active and retired A320/B737 Commercial Commanders mentor theory subjects alongside practical airline cockpit decision-making.',
  },
  {
    icon: GraduationCap,
    title: 'Day-One Class XII Scholarships',
    detail: `Immediate ₹40,000–₹70,000 fee waivers on our ${formatINR(SITE_CONFIG.scholarship.baseFeeInr)} 6-subject CPL ground programme plus Stage 3 100% flight-training sponsorship path.`,
  },
  {
    icon: Compass,
    title: '30 Hrs Simulator Included',
    detail:
      'Hands-on instrument intercepts, checklists & flight procedures integrated with DGCA ground theory before joining any FTO.',
  },
] as const

export default function AboutUsPage() {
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
              { name: 'About Us', path: '/about-us' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                {SITE_CONFIG.legalName} • EST. FOR FIRST-ATTEMPT PILOTS
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Modern Indian Aviation Ground School Led by Airline Captains
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Aviators Of Tomorrow trains aspiring pilots in Dwarka Sector 7, New Delhi and via
                two-way Pan-India Live Online batches. Combining a {SITE_CONFIG.stats.passRate}{' '}
                success track, {SITE_CONFIG.stats.rating}/5 Google rating ({SITE_CONFIG.stats.reviewCount}{' '}
                reviews), and 30 hours of integrated simulator orientation, we prepare cadets to clear
                DGCA exams cleanly on their very first attempt.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase text-amber-700">Faculty Experience</p>
                  <p className="mt-1 text-lg font-black text-cockpit-navy">
                    {SITE_CONFIG.stats.experience} ({SITE_CONFIG.stats.flightHours})
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase text-sky-800">Batch Standard</p>
                  <p className="mt-1 text-lg font-black text-cockpit-navy">Max {SITE_CONFIG.stats.batchSize}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase text-emerald-700">Verified Track</p>
                  <p className="mt-1 text-lg font-black text-cockpit-navy">
                    {SITE_CONFIG.stats.passRate} First-Attempt
                  </p>
                </div>
              </div>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="about_us_page"
                title="Visit Our Dwarka Center"
                subtitle="Meet our Airline Captains, inspect classroom batches & check Class XII scholarship eligibility."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="WHY ASPIRANTS & PARENTS TRUST AOT"
            title="Built Around Transparency, Merit & Cockpit Discipline"
            description="Every batch combines conceptual mastery, honest career roadmapping (including NIOS Non-PCM support), and merit-driven Stage 1 to Stage 3 scholarships."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cockpit-navy text-amber-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-xl font-black text-cockpit-navy">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">{pillar.detail}</p>
                </div>
              )
            })}
          </div>

          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-slate-200 lg:col-span-5">
              <Image
                src="/images/mega-dgca-cpl.webp"
                alt="Aviators Of Tomorrow Dwarka classroom DGCA navigation training"
                width={640}
                height={360}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-900">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                FLAGSHIP TRAINING CAMPUS &amp; NATIONAL LIVE CLASSES
              </span>
              <h2 className="text-2xl font-black text-cockpit-navy">{SITE_CONFIG.address}</h2>
              <ul className="space-y-2 text-sm font-semibold text-slate-800">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                  New Batches commence on {SITE_CONFIG.nextBatchRule}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                  Complete Computer Number, BVC &amp; Class 1/2 Medical documentation assistance
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/faculty-and-mentors"
                  className="inline-flex min-h-[48px] items-center rounded-full bg-cockpit-navy px-6 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  Meet Airline Captain Faculty
                </Link>
                <Link
                  href="/student-results-hall-of-fame"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-slate-300 bg-white px-6 text-sm font-bold text-cockpit-navy transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  View Student Reviews &amp; Results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="Admissions & Institutional FAQs"
        description="Key answers verified by Aviators Of Tomorrow academic leadership."
      />
    </>
  )
}
