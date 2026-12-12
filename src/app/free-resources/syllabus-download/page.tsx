import { BookOpen, CheckCircle2, Download, FileText } from 'lucide-react'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { CORE_PROGRAMS, HOMEPAGE_FAQS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { formatINR } from '@/lib/utils'

export const metadata = buildRouteMetadata({
  title: 'Download DGCA CPL Syllabus & Fee PDF | Aviators Of Tomorrow',
  description:
    'Download the official 2027 AOT DGCA CPL 6-subject syllabus, 30 hrs simulator plan & ₹40,000–₹70,000 Class XII scholarship fee guide PDF.',
  path: '/free-resources/syllabus-download',
})

export default function SyllabusDownloadPage() {
  const cplSubjects = CORE_PROGRAMS.slice(0, 6)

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
              { name: 'Syllabus & Fee PDF', path: '/free-resources/syllabus-download' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <FileText className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                OFFICIAL 2027 SYLLABUS &amp; SCHOLARSHIP BROCHURE (PDF)
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                DGCA CPL Complete Syllabus &amp; 2027 Fee Structure PDF
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Download our complete module guide covering all 6 DGCA theory subjects, 30 hours of
                integrated simulator orientation, {SITE_CONFIG.stats.batchSize} batch rules, and the{' '}
                {formatINR(SITE_CONFIG.scholarship.baseFeeInr)} Progressive Scholarship waiver slabs.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/downloads/aot-dgca-cpl-syllabus-2026.pdf"
                  download="AOT-DGCA-CPL-Syllabus-2027.pdf"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-aviation-gold via-aviation-gold-bright to-aviation-gold-deep px-7 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-aviation-gold"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download 2027 Syllabus PDF</span>
                </a>
                <a
                  href="/downloads/aot-dgca-cpl-syllabus-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-bold text-cockpit-navy shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Preview PDF in Browser</span>
                </a>
              </div>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="syllabus_download_page"
                title="Request Batch Timetable & EMI Breakdown"
                subtitle="Get custom subject schedules for Classroom (Dwarka Sec 7) or Pan-India Live Online on WhatsApp."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-sky-900">
              INCLUDED IN THE SYLLABUS
            </p>
            <h2 className="text-2xl font-black text-cockpit-navy sm:text-3xl">
              6 DGCA Theory Subjects + 30 Hrs Simulator Orientation
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cplSubjects.map((item) => (
              <Link
                key={item.slug}
                href={item.path}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm transition-all hover:border-slate-300 hover:bg-white hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sky-900">
                    {item.duration} • {item.passingMark}
                  </p>
                  <h3 className="text-lg font-black text-cockpit-navy">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-800">{item.tagline}</p>
                </div>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Subject Modules →</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="Syllabus & Batch FAQs"
        description="Official clarifications verified by Aviators Of Tomorrow faculty."
      />
    </>
  )
}
