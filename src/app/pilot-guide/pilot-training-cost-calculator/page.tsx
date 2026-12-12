import { Calculator } from 'lucide-react'
import { ConversionToolsSection } from '@/components/home/ConversionToolsSection'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { getGuideBySlug, HOMEPAGE_FAQS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { formatINR } from '@/lib/utils'

export const metadata = buildRouteMetadata({
  title: 'Pilot Training Cost Calculator 2027 | Aviators Of Tomorrow',
  description:
    'Estimate your 2027 Indian CPL budget with AOT Class XII scholarships (₹40k–₹70k off ₹2,90,000), India vs Abroad flying & Type Rating.',
  path: '/pilot-guide/pilot-training-cost-calculator',
})

export default function PilotCostCalculatorPage() {
  const costGuide = getGuideBySlug('pilot-training-cost-india-vs-abroad')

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
              { name: 'Cost Calculator', path: '/pilot-guide/pilot-training-cost-calculator' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <Calculator className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                TRANSPARENT 2027 CPL FEE PLANNER
              </span>
              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Commercial Pilot Training &amp; Scholarship Cost Calculator
              </h1>
              <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                Select your Class XII score band (Stage 1 immediate waiver up to ₹70,000 off{' '}
                {formatINR(SITE_CONFIG.scholarship.baseFeeInr)}), flying pathway (India CPL /
                Abroad / Cadet CPP), and optional A320/B737 Type Rating estimate.
              </p>
              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-6">
              <ConversionToolsSection focusTool="calculator" embedded />
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={costGuide?.faqs ?? HOMEPAGE_FAQS}
        title="CPL Fee & Scholarship FAQs"
        description="Official Class XII waiver tiers and transparent pilot training budget planning."
      />
    </>
  )
}
