import { CalendarCheck2, CheckCircle2, Clock, MapPin } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { HOMEPAGE_FAQS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { formatINR } from '@/lib/utils'

export const metadata = buildRouteMetadata({
  title: 'Book Free Demo & 1-on-1 Counseling | Aviators Of Tomorrow',
  description:
    'Book a free pilot counseling call or classroom demo at Dwarka Sector 7 Delhi & Pan-India Live Online. Check Class XII scholarship slabs.',
  path: '/book-free-counseling',
})

export default function BookFreeCounselingPage() {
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
              { name: 'Book Free Counseling', path: '/book-free-counseling' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <CalendarCheck2 className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                FREE DEMO CLASS &amp; SCHOLARSHIP ASSESSMENT
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Book 1-on-1 Pilot Career Counseling &amp; Free Classroom Demo
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Speak directly with our Dwarka Sector 7 admissions counselors and Senior Airline
                Captain mentors for clarity on 6 DGCA ground subjects, 20 hrs simulator training,
                NIOS eligibility, Class 1/2 medicals, and Class XII fee waivers off{' '}
                <strong className="text-cockpit-navy">{formatINR(SITE_CONFIG.scholarship.baseFeeInr)}</strong>.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-sky-800">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Next Batch</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-cockpit-navy">{SITE_CONFIG.nextBatchRule}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Class XII Waiver</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-cockpit-navy">₹40,000 – ₹70,000 Off</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-amber-700">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Campus &amp; Online</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-cockpit-navy">Dwarka Delhi + Live</p>
                </div>
              </div>

              <ProgramActionButtons tone="dark" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="book_free_counseling_page"
                title="Confirm Your Free Demo Slot"
                subtitle={`Offline visit at ${SITE_CONFIG.shortAddress} or two-way interactive Live Online session.`}
              />
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="Counseling & Admissions FAQs"
        description="Transparent answers for Class 12 PCM, Commerce/Arts (NIOS), and cadet candidates."
      />
    </>
  )
}
