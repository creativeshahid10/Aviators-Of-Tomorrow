import { ShieldCheck } from 'lucide-react'
import { ConversionToolsSection } from '@/components/home/ConversionToolsSection'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { HOMEPAGE_FAQS } from '@/data/catalog'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: '60-Sec Pilot Eligibility Quiz | Aviators Of Tomorrow',
  description:
    'Check your Indian DGCA Commercial Pilot eligibility in 60 seconds: 10+2 PCM, Commerce/Arts NIOS pathway, Cadet Prep & Class XII scholarship.',
  path: '/eligibility-quiz',
})

export default function EligibilityQuizPage() {
  return (
    <>
      <section className="relative overflow-x-hidden border-b border-slate-200/80 bg-white pb-12 pt-20 text-cockpit-navy sm:pb-14 md:pt-24 lg:pt-[108px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(14,165,233,0.09),rgba(245,158,11,0.05)_42%,transparent_72%)]"
        />
        <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="light"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Eligibility Quiz', path: '/eligibility-quiz' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                DGCA ELIGIBILITY &amp; NIOS CHECK
              </span>
              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Check Your Commercial Pilot Eligibility in 60 Seconds
              </h1>
              <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                Answer two quick steps on the right to get your personalized Class 12 PCM or NIOS
                roadmap, DGCA exam order, and Class XII scholarship slab.
              </p>
              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-6">
              <ConversionToolsSection focusTool="quiz" embedded />
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="DGCA Eligibility & NIOS FAQs"
        description="Clarifications for Class 10, Class 12 PCM, Non-PCM Commerce/Arts students, and graduates."
      />
    </>
  )
}
