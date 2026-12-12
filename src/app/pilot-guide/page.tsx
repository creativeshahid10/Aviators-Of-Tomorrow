import { ArrowRight, BookOpenCheck, Compass } from 'lucide-react'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { HOMEPAGE_FAQS, PILOT_GUIDES } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'DGCA Pilot Career Guides 2027 | Aviators Of Tomorrow',
  description:
    'Step-by-step Indian pilot career guides: DGCA Computer Number, Class 1 & 2 Medicals, NIOS Non-PCM eligibility & 2027 pilot salary.',
  path: '/pilot-guide',
})

export default function PilotGuideIndexPage() {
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
              { name: 'Pilot Guide', path: '/pilot-guide' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <Compass className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                OFFICIAL 2027 INDIA PILOT ROADMAP
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                DGCA &amp; Commercial Pilot Career Guides
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Direct, factual answers for aspiring pilots and parents — covering Class 12 PCM or
                NIOS Physics/Maths eligibility, DGCA Class 1 &amp; 2 Medicals, Pariksha Computer
                Number filing, and realistic 2027 Indian airline salaries.
              </p>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="pilot_guide_directory"
                title="Need Personal Eligibility Help?"
                subtitle={`Talk to our ${SITE_CONFIG.shortAddress} flight counseling desk for zero-confusion guidance.`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PILOT_GUIDES.map((guide, index) => (
              <Link
                key={guide.slug}
                href={guide.path}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-900">
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Guide 0{index + 1}</span>
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {guide.keySteps.length} Action Steps
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold text-cockpit-navy group-hover:text-sky-800">
                    {guide.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-700">
                    {guide.directAnswer}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-3 text-sm font-bold text-sky-800">
                  <span>Read Complete Guide</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="Common Questions on Becoming a Pilot in India"
      />
    </>
  )
}
