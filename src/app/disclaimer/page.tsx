import { AlertTriangle, ExternalLink, FileWarning, Scale, ShieldAlert } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = buildRouteMetadata({
  title: 'Disclaimer | Aviators Of Tomorrow',
  description:
    'Official legal disclaimer regarding DGCA aviation regulations, medical fitness requirements, program updates, and liability for Aviators Of Tomorrow.',
  path: '/disclaimer',
})

const DISCLAIMER_CLAUSES = [
  {
    icon: FileWarning,
    title: 'General Information & Accuracy',
    body: 'The information provided on this website is for general informational purposes only. While Aviators Of Tomorrow makes every effort to keep information accurate and up to date, aviation regulations and DGCA training requirements evolve, and we make no representations or warranties of any kind regarding completeness or reliability.',
  },
  {
    icon: ExternalLink,
    title: 'External Links',
    body: 'This website may contain links to external websites (including DGCA, eGCA, Pariksha, and NIOS portals) that are not provided or maintained by Aviators Of Tomorrow. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on external websites.',
  },
  {
    icon: AlertTriangle,
    title: 'No Job or Licensing Guarantees',
    body: 'While we are committed to providing high-quality pilot training, Aviators Of Tomorrow does not guarantee job placement or licensing outcomes. The aviation industry is dynamic and subject to airline hiring cycles and regulatory factors beyond our control.',
  },
  {
    icon: ShieldAlert,
    title: 'Changes to Programs & Medical Requirements',
    body: 'Aviators Of Tomorrow reserves the right to make changes to its training programs, schedules, pricing, and policies without prior notice. Prospective students must meet strict medical standards set by the Directorate General of Civil Aviation (DGCA); Aviators Of Tomorrow is not responsible for changes in an individual’s medical status.',
  },
  {
    icon: Scale,
    title: 'Limitation of Liability & Governing Law',
    body: 'In no event will Aviators Of Tomorrow be liable for any indirect or consequential loss or damage arising out of the use of this website or our training programs. This disclaimer is governed by Indian law, with exclusive jurisdiction of the courts of New Delhi.',
  },
] as const

export default function DisclaimerPage() {
  return (
    <section className="bg-white pb-16 pt-24 text-cockpit-navy sm:pt-28">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          tone="light"
          items={[
            { name: 'Home', path: '/' },
            { name: 'Disclaimer', path: '/disclaimer' },
          ]}
        />

        <header className="space-y-2 border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Official Disclaimer</h1>
          <p className="text-sm text-slate-600">
            {SITE_CONFIG.legalName} • New Delhi Jurisdiction
          </p>
        </header>

        <div className="space-y-4">
          {DISCLAIMER_CLAUSES.map((clause) => {
            const Icon = clause.icon
            return (
              <div
                key={clause.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-800">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-extrabold text-cockpit-navy">{clause.title}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{clause.body}</p>
              </div>
            )
          })}
        </div>

        <p className="text-sm text-slate-700">
          Questions about this disclaimer? Contact us at{' '}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-bold text-sky-800 underline hover:text-cockpit-navy"
          >
            {SITE_CONFIG.email}
          </a>{' '}
          or visit our{' '}
          <Link href="/contact" className="font-bold text-sky-800 underline hover:text-cockpit-navy">
            Contact page
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
