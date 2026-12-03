'use client'

import { CheckCircle2, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VERIFIED_REVIEWS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'

const TONE_MAP = {
  sky: 'bg-sky-100 text-sky-900 border-sky-200',
  amber: 'bg-amber-100 text-amber-900 border-amber-200',
  emerald: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  indigo: 'bg-indigo-100 text-indigo-900 border-indigo-200',
} as const

/**
 * PixelSquad-inspired 3-card Verified Google Reviews Carousel showcasing
 * authentic Aviators Of Tomorrow student feedback.
 */
export function ReviewsCarousel() {
  const [pageIndex, setPageIndex] = useState(0)
  const pageSize = 3
  const totalPages = Math.ceil(VERIFIED_REVIEWS.length / pageSize)
  const visibleReviews = VERIFIED_REVIEWS.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize
  )

  function prev() {
    setPageIndex((p) => (p === 0 ? totalPages - 1 : p - 1))
  }

  function next() {
    setPageIndex((p) => (p === totalPages - 1 ? 0 : p + 1))
  }

  return (
    <section id="reviews" className="scroll-mt-24 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            tone="light"
            eyebrow={`${SITE_CONFIG.stats.rating} / 5.0 RATING ON GOOGLE (${SITE_CONFIG.stats.reviewCount} REVIEWS)`}
            title="What Our Student Pilots Say"
            description="Trusted by aspiring CPL & airline cadet pilots across Delhi NCR and Pan-India live online cohorts."
          />

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-xs font-bold text-slate-700">
              Showing {VERIFIED_REVIEWS.length} Verified Reviews
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous student reviews"
              className="inline-flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-slate-200 bg-white text-cockpit-navy shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next student reviews"
              className="inline-flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-slate-200 bg-white text-cockpit-navy shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-black ${TONE_MAP[review.avatarTone]}`}
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-cockpit-navy">
                        <span>{review.name}</span>
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600"
                          aria-label="Verified student"
                        />
                      </p>
                      <p className="text-xs font-medium text-slate-700">{review.role}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="ml-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    Verified Review
                  </span>
                </div>

                <div className="mt-4 flex gap-2">
                  <Quote className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-slate-800">{review.quote}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-bold text-sky-900">
                  {review.programTag}
                </span>
                <span className="font-medium text-slate-600">{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPageIndex(idx)}
              aria-label={`Show review page ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                pageIndex === idx ? 'w-8 bg-cockpit-navy' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
