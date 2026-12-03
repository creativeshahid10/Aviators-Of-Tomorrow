import { Award, CheckCircle2, Star } from 'lucide-react'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VERIFIED_REVIEWS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Student Results & Google Reviews | Aviators Of Tomorrow',
  description:
    'Read verified 4.9/5 Google reviews (168+ reviews) and discover how AOT 10-student micro batches achieve a 98%+ DGCA first-attempt track.',
  path: '/student-results-hall-of-fame',
})

export default function StudentResultsPage() {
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
              { name: 'Results & Reviews', path: '/student-results-hall-of-fame' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <Award className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                {SITE_CONFIG.stats.rating}/5 GOOGLE RATING • {SITE_CONFIG.stats.reviewCount} VERIFIED REVIEWS
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Student Outcomes &amp; Verified Google Reviews
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                With micro batches capped strictly at {SITE_CONFIG.stats.batchSize} and led by
                Airline Commanders with {SITE_CONFIG.stats.experience} experience, Aviators Of
                Tomorrow maintains a {SITE_CONFIG.stats.passRate} DGCA &amp; airline selection
                success track across classroom and Live Online cohorts.
              </p>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="results_hall_of_fame"
                title="Join Our Next 10-Student Batch"
                subtitle="Reserve a seat for 1st-of-month classroom or interactive Pan-India Live Online training."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="VERIFIED CADET & CPL FEEDBACK"
            title="What Our Ground School Graduates Say"
            description="Every review below is taken directly from verified Google student feedback for Aviators Of Tomorrow."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-cockpit-navy">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-600" aria-hidden="true" />
                      {review.rating}.0 / 5
                    </span>
                    <span className="text-xs font-bold text-emerald-800">{review.date}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">&ldquo;{review.quote}&rdquo;</p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cockpit-navy text-xs font-black text-amber-300">
                    {review.initials}
                  </span>
                  <div>
                    <p className="text-sm font-black text-cockpit-navy">{review.name}</p>
                    <p className="text-xs font-semibold text-slate-700">{review.role}</p>
                    <p className="text-xs font-bold text-sky-900">{review.programTag}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                STAGE 1 TO STAGE 3 PROGRESSIVE SCHOLARSHIP
              </p>
              <h2 className="text-xl font-black text-cockpit-navy">
                Target 90%+ in DGCA Papers to Unlock 100% Flight Training Sponsorship
              </h2>
            </div>
            <Link
              href="/programs/dgca-cpl-ground-classes"
              className="inline-flex min-h-[48px] shrink-0 items-center rounded-full bg-cockpit-navy px-6 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              Explore Flagship CPL Program
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
