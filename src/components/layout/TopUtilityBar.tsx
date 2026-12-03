'use client'

import { Award, MapPin, Phone, X, Zap } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { SITE_CONFIG } from '@/lib/constants/site'

/** Dismissible desktop top utility bar displaying campus location, helpline, and quick links. */
export function TopUtilityBar() {
  const [visible, setVisible] = useState(true)

  function handleDismiss() {
    setVisible(false)
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('aot:topbar-visibility', { detail: { visible: false } })
      )
    }
  }

  if (!visible) return null

  return (
    <div className="relative z-40 hidden h-11 border-b border-slate-800/80 bg-cockpit-deep text-xs text-slate-100 md:block">
      <div className="mx-auto flex h-full max-w-[1480px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
            <MapPin className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span>Offline Center: Dwarka Sec 7 Delhi &amp; Pan-India Live Online</span>
          </span>
          <a
            href={`tel:${SITE_CONFIG.phoneE164}`}
            className="inline-flex h-11 items-center gap-1.5 font-semibold text-white transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Phone className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Student Helpline: {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/#results"
            className="inline-flex h-11 items-center gap-1.5 font-semibold text-emerald-300 transition-colors hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DGCA Results ({SITE_CONFIG.stats.passRate} Pass Rate)</span>
          </Link>
          <span aria-hidden="true" className="text-slate-600">
            |
          </span>
          <Link
            href="/#eligibility-quiz"
            className="inline-flex h-11 items-center gap-1 font-bold text-amber-300 transition-colors hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Check Eligibility Quiz</span>
          </Link>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close top announcement bar"
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
