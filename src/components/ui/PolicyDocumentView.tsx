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
      <section className="cockpit-grid-pattern overflow-x-hidden bg-cockpit-navy pb-12 pt-24 text-white sm:pb-16 sm:pt-28 md:pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { name: 'Home', path: '/' },
              { name: breadcrumbLabel, path },
            ]}
          />

          <div className="mt-6 max-w-4xl space-y-5">
            <span className="inline-flex items-center rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-200">
              {badge} • Updated {lastUpdated}
            </span>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="text-base leading-relaxed text-slate-200">{summary}</p>
            <ProgramActionButtons tone="dark" programName="DGCA CPL Ground Classes" />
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
