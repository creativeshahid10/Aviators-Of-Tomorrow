import { Target } from 'lucide-react'
import { ConversionToolsSection } from '@/components/home/ConversionToolsSection'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { getGuideBySlug, HOMEPAGE_FAQS } from '@/data/catalog'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Free DGCA Online Mock Test Portal | Aviators Of Tomorrow',
  description:
    'Practice free DGCA CPL sample questions for Air Navigation, Aviation Meteorology & Air Regulations against the 70% Pariksha passing standard.',
  path: '/free-resources/dgca-mock-test',
})

export default function DgcaMockTestPage() {
  const examGuide = getGuideBySlug('dgca-exam-pattern-and-passing-criteria')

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
              { name: 'Pilot Guide', path: '/pilot-guide' },
              { name: 'Free DGCA Mock Test', path: '/free-resources/dgca-mock-test' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <Target className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                70% DGCA PARIKSHA BENCHMARK
              </span>
              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Free DGCA Online Mock Test Simulator
              </h1>
              <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                Test your readiness across Air Navigation, Aviation Meteorology, and Air Regulations
                with instant scoring calibrated against DGCA&apos;s 70% pass benchmark.
              </p>
              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-6">
              <ConversionToolsSection focusTool="mock" embedded />
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={examGuide?.faqs ?? HOMEPAGE_FAQS}
        title="DGCA Mock Test & Exam FAQs"
        description="Practice strategy and Pariksha CBT rules explained by Airline Captains."
      />
    </>
  )
}
