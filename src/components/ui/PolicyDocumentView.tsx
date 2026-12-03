import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SITE_CONFIG } from '@/lib/constants/site'

export interface PolicySectionItem {
  heading: string
  body: string[]
}

interface PolicyDocumentViewProps {
  badge: string
  title: string
  summary: string
  lastUpdated: string
  breadcrumbLabel: string
  path: string
  sections: PolicySectionItem[]
}

/** Shared accessible document layout for AOT legal, scholarship, and institutional policies. */
export function PolicyDocumentView({
  badge,
  title,
  summary,
  lastUpdated,
  breadcrumbLabel,
  path,
  sections,
}: PolicyDocumentViewProps) {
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
              { name: breadcrumbLabel, path },
            ]}
          />

          <div className="mt-4 max-w-4xl space-y-5">
            <span className="inline-flex items-center rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
              {badge} • Updated {lastUpdated}
            </span>
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
              {title}
            </h1>
            <p className="text-base leading-relaxed text-slate-700">{summary}</p>
            <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          {sections.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
            >
              <h2 className="text-xl font-black text-cockpit-navy">{section.heading}</h2>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 sm:text-base">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="text-sm text-slate-800">
              <p className="font-extrabold text-cockpit-navy">{SITE_CONFIG.legalName}</p>
              <p className="mt-0.5">{SITE_CONFIG.address}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center rounded-full bg-cockpit-navy px-6 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              Contact Compliance Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
