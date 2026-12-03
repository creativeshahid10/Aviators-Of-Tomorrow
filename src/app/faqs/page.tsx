import { HelpCircle } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { CORE_PROGRAMS, HOMEPAGE_FAQS, PILOT_GUIDES } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import type { FaqEntry } from '@/types/aviation'

export const metadata = buildRouteMetadata({
  title: 'Pilot Training & DGCA CPL FAQs | Delhi | AOT',
  description:
    'Answers on DGCA CPL ground classes in Dwarka Delhi, Class 12 PCM/NIOS eligibility, Class 1/2 medicals, scholarship slabs & cadet pilot prep.',
  path: '/faqs',
})

const DELHI_LOCAL_FAQS: FaqEntry[] = [
  {
    question: 'Where is Aviators Of Tomorrow located in Delhi for offline DGCA classes?',
    answer: `Our flagship offline ground school is at ${SITE_CONFIG.address}, just 2 minutes from Dwarka Sector 7 / Ramphal Chowk, with pan-India two-way Live Online batches for outstation students.`,
  },
  {
    question: 'What are the batch size and start dates for DGCA CPL Ground School in Delhi?',
    answer: `Every batch is strictly capped at ${SITE_CONFIG.stats.batchSize} for personal Captain mentorship. New classroom and Live Online batches start on the ${SITE_CONFIG.nextBatchRule}.`,
  },
  {
    question: 'Do you provide 20 hours of simulator training with DGCA ground classes?',
    answer:
      'Yes. All 6 DGCA theory subjects (Air Navigation, Aviation Meteorology, Air Regulations, Technical General, Technical Specific, and WPC RTR(A)) include 20 hours of integrated glass-cockpit simulator orientation.',
  },
]

export default function FaqsPage() {
  const programFaqs = CORE_PROGRAMS.slice(0, 4).flatMap((p) => p.faqs.slice(0, 2))
  const guideFaqs = PILOT_GUIDES.slice(0, 4).flatMap((g) => g.faqs.slice(0, 2))

  const seen = new Set<string>()
  const allFaqs: FaqEntry[] = [...DELHI_LOCAL_FAQS, ...HOMEPAGE_FAQS, ...programFaqs, ...guideFaqs].filter(
    (item) => {
      const key = item.question.trim().toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    }
  )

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
              { name: 'FAQs', path: '/faqs' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <HelpCircle className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                DELHI DGCA GROUND SCHOOL • COMPLETE FAQ HUB
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Frequently Asked Questions on Pilot Training &amp; DGCA Exams
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Clear, verified answers on Class 12 PCM or NIOS eligibility, DGCA Class 1 &amp; 2
                medicals, fees, Class XII scholarships, and IndiGo / Air India / Akasa Cadet
                preparation in Dwarka, New Delhi.
              </p>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="faqs_page"
                title="Still Have a Specific Question?"
                subtitle="Get a direct 1-on-1 callback from our Dwarka Sector 7 admissions & Captain mentoring desk."
              />
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={allFaqs}
        title="All Pilot Training, DGCA & Scholarship FAQs"
        description="Structured answers for aspiring pilots, parents, and foreign CPL conversion candidates."
      />
    </>
  )
}
