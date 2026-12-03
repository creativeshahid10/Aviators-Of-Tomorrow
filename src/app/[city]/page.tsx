import { ArrowUpRight, CheckCircle2, Clock, GraduationCap, MapPin, PlaneTakeoff } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CITY_HUBS, CORE_PROGRAMS, getCityBySlug } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { buildOrganizationSchema } from '@/lib/seo/schema'
import { formatINR } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return CITY_HUBS.map((city) => ({ city: city.slug }))
}

interface CityLandingProps {
  params: Promise<{ city: string }>
}

export async function generateMetadata({ params }: CityLandingProps): Promise<Metadata> {
  const { city } = await params
  const hub = getCityBySlug(city)
  if (!hub) return {}

  return buildRouteMetadata({
    title: hub.metaTitle,
    description: hub.metaDescription,
    path: hub.path,
  })
}

export default async function CityLandingPage({ params }: CityLandingProps) {
  const { city } = await params
  const hub = getCityBySlug(city)
  if (!hub) {
    notFound()
  }

  const featuredPrograms = CORE_PROGRAMS.slice(0, 6)
  const otherCities = CITY_HUBS.filter((item) => item.slug !== hub.slug)

  const cityFaqs = [
    ...hub.faqs,
    {
      question: `How can students from ${hub.city} join Aviators Of Tomorrow DGCA Ground Classes?`,
      answer: `Students in ${hub.city}, ${hub.state} can join our two-way interactive Live Online classes directly from home under Airline Captains, or relocate to attend offline batches at our Dwarka Sector 7, New Delhi campus.`,
    },
    {
      question: `What is the fee and Class XII scholarship for ${hub.city} students?`,
      answer: `The base 6-subject DGCA CPL Ground + 20-hour simulator fee is ₹2,90,000, with immediate Stage 1 Class XII waivers of ₹40,000 to ₹70,000 off based on board marks (60% to 90%+).`,
    },
    {
      question: `When does the next batch start for ${hub.city} pilot aspirants?`,
      answer: `New 10-student micro batches start on the ${SITE_CONFIG.nextBatchRule} for both Live Online and Delhi offline cohorts, covering Air Navigation, Meteorology, Air Regulations, Technical General/Specific, and WPC RTR(A).`,
    },
  ]

  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />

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
              { name: `Pilot Training (${hub.city})`, path: hub.path },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <MapPin className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                {hub.city} • {hub.state}
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                {hub.title}
              </h1>

              <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lg backdrop-blur-md">
                <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  Training Formats for {hub.city}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {hub.directAnswer}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {hub.batchModes.map((mode) => (
                  <div
                    key={mode}
                    className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold text-cockpit-navy">{mode}</span>
                  </div>
                ))}
              </div>

              <ProgramActionButtons
                tone="light"
                programName="DGCA CPL Ground Classes"
                whatsappMessage={`Hi Aviators Of Tomorrow, I am based in ${hub.city} and want batch details & Class XII scholarship info.`}
              />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source={`city_${hub.slug}`}
                title={`Book ${hub.city} Counseling / Demo Class`}
                subtitle={`Check live online & Dwarka hybrid seat availability (Next batch: ${SITE_CONFIG.nextBatchRule}).`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  AOT PROGRESSIVE SCHOLARSHIP &amp; SIMULATOR ADVANTAGE
                </span>
                <h2 className="text-2xl font-black text-cockpit-navy">
                  All 6 DGCA Subjects + 20 Hrs Simulator • Fee ₹2,90,000
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Students from {hub.city} receive immediate Class XII admission waivers from
                  ₹40,000 to ₹70,000 (net fee from ₹2,20,000), small 10-student batch mentoring, and
                  Stage 3 100% flight-training sponsorship eligibility.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {SITE_CONFIG.scholarship.tiers.slice(0, 2).map((tier) => (
                  <div
                    key={tier.label}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="text-[11px] font-bold text-slate-700">{tier.label}</p>
                    <p className="mt-1 text-lg font-black text-emerald-800">
                      {formatINR(tier.discountInr)} Off
                    </p>
                    <p className="text-xs font-bold text-cockpit-navy">
                      Net: {formatINR(tier.netFeeInr)}*
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              tone="light"
              eyebrow="AVAILABLE TRACKS"
              title={`Courses Available for Aspirants in ${hub.city}`}
            />

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredPrograms.map((program) => (
                <Link
                  key={program.slug}
                  href={program.path}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{program.duration}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-sky-700" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-cockpit-navy group-hover:text-sky-800">
                      {program.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-700">{program.tagline}</p>
                  </div>
                  <p className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs font-bold text-cockpit-navy">
                    <PlaneTakeoff className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    <span>{program.passingMark}</span>
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-8">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Other Pan-India Training Hubs
            </p>
            <div className="flex flex-wrap gap-2.5">
              {otherCities.map((other) => (
                <Link
                  key={other.slug}
                  href={other.path}
                  className="inline-flex min-h-[48px] items-center rounded-full border border-slate-300 bg-slate-50 px-5 text-sm font-bold text-cockpit-navy transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  {other.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={cityFaqs}
        title={`${hub.city} Batch & Admissions FAQs`}
      />
    </>
  )
}
