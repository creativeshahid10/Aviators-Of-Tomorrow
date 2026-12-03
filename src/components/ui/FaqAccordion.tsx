'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { JsonLd } from '@/components/seo/JsonLd'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { buildFaqSchema } from '@/lib/seo/schema'
import { cn } from '@/lib/utils'
import type { FaqEntry } from '@/types/aviation'

interface FaqAccordionProps {
  faqs: FaqEntry[]
  eyebrow?: string
  title?: string
  description?: string
  tone?: 'light' | 'dark'
  id?: string
}

/** Reusable AEO FAQ accordion paired automatically with FAQPage JSON-LD schema. */
export function FaqAccordion({
  faqs,
  eyebrow = 'ANSWERS FOR ASPIRANTS & PARENTS',
  title = 'Frequently Asked Questions',
  description,
  tone = 'light',
  id = 'faqs',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  if (faqs.length === 0) return null

  const isLight = tone === 'light'

  return (
    <section
      id={id}
      className={cn('scroll-mt-24 py-14 sm:py-16', isLight ? 'bg-slate-50/70' : 'bg-cockpit-navy')}
    >
      <JsonLd data={buildFaqSchema(faqs)} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone={tone}
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-8 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className={cn(
                  'overflow-hidden rounded-2xl border shadow-sm',
                  isLight
                    ? 'border-slate-200 bg-white'
                    : 'border-slate-700/70 bg-slate-900/70 text-white'
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={cn(
                    'flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 sm:text-base',
                    isLight
                      ? 'text-cockpit-navy hover:bg-slate-50'
                      : 'text-white hover:bg-slate-800/70'
                  )}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 transition-transform duration-200',
                      isLight ? 'text-sky-700' : 'text-sky-300',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div
                    className={cn(
                      'border-t px-5 py-4 text-sm leading-relaxed',
                      isLight
                        ? 'border-slate-100 text-slate-700'
                        : 'border-slate-800 text-slate-200'
                    )}
                  >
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
