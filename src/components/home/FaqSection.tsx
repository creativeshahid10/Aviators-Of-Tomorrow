'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { JsonLd } from '@/components/seo/JsonLd'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { HOMEPAGE_FAQS } from '@/data/catalog'
import { buildFaqSchema } from '@/lib/seo/schema'

/** AEO-optimized FAQ Accordion paired with structured FAQPage JSON-LD schema. */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faqs" className="scroll-mt-24 bg-slate-50/70 py-14 sm:py-20">
      <JsonLd data={buildFaqSchema(HOMEPAGE_FAQS)} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          align="center"
          eyebrow="ANSWERS FOR ASPIRANTS & PARENTS"
          title="Frequently Asked Questions"
          description="Clear facts on DGCA eligibility, NIOS Maths & Physics, exam passing marks, and ground school duration."
        />

        <div className="mt-8 space-y-3">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-cockpit-navy transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 sm:text-base"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-sky-700 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-700">
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
