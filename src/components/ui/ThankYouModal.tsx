'use client'

import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  MapPin,
  PhoneCall,
  PlaneTakeoff,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildWhatsAppLink } from '@/lib/utils'

const OPEN_THANK_YOU_EVENT = 'aot:open-thank-you-modal'

export interface ThankYouModalPayload {
  name?: string
  program?: string
}

/** Opens the frosted-glass Thank You popup directly over the current page. */
export function openThankYouModal(payload?: ThankYouModalPayload): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_THANK_YOU_EVENT, { detail: payload ?? {} }))
  }
}

export function ThankYouModal() {
  const [open, setOpen] = useState(false)
  const [studentName, setStudentName] = useState('')
  const [selectedProgram, setSelectedProgram] = useState('DGCA CPL Ground Classes')
  const [remaining, setRemaining] = useState(3)

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<ThankYouModalPayload>).detail
      setStudentName(detail?.name?.trim() || '')
      setSelectedProgram(detail?.program?.trim() || 'DGCA CPL Ground Classes')
      setRemaining(3)
      setOpen(true)
    }

    window.addEventListener(OPEN_THANK_YOU_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_THANK_YOU_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    if (remaining <= 0) {
      setOpen(false)
      return
    }
    const timer = window.setTimeout(() => {
      setRemaining((prev) => prev - 1)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [open, remaining])

  if (!open) return null

  const waHref = buildWhatsAppLink(
    SITE_CONFIG.phoneE164,
    `Hi Aviators Of Tomorrow team, I just submitted an enquiry for ${selectedProgram}. Please share batch & scholarship details.`
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false)
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-white/80 bg-white/85 p-6 text-slate-900 shadow-2xl backdrop-blur-2xl sm:p-8">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close confirmation popup"
          className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50/90 text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-sm">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>

          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-sky-900">
            <PlaneTakeoff className="h-3 w-3 text-amber-600" aria-hidden="true" />
            FLIGHT PLAN CONFIRMED
          </span>

          <h2
            id="thank-you-modal-title"
            className="mt-3 text-2xl font-black tracking-tight text-cockpit-navy sm:text-3xl"
          >
            Thank You{studentName ? `, ${studentName}` : ''}!
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Your counseling &amp; syllabus request for{' '}
            <span className="font-bold text-cockpit-navy">{selectedProgram}</span> has been received
            by our Dwarka Sector 7 Admissions Desk.
          </p>

          <div className="mt-5 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-5 text-sm font-extrabold text-slate-950 shadow-md shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Now</span>
            </a>

            <a
              href={`tel:${SITE_CONFIG.phoneE164}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 text-sm font-bold text-cockpit-navy shadow-sm transition hover:bg-white"
            >
              <PhoneCall className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* 1, 2, 3 Titles Only */}
        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-200/80 pt-4 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/75 px-2.5 py-2.5 text-center shadow-sm">
            <CalendarCheck2 className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
            <span className="text-xs font-extrabold text-cockpit-navy">1. Quick Callback</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/75 px-2.5 py-2.5 text-center shadow-sm">
            <Award className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span className="text-xs font-extrabold text-cockpit-navy">2. Scholarship Review</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/75 px-2.5 py-2.5 text-center shadow-sm">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span className="text-xs font-extrabold text-cockpit-navy">3. Demo &amp; Simulator</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-1 text-center">
          <p className="text-xs font-semibold text-sky-800" aria-live="polite">
            Returning you back in {Math.max(remaining, 0)}s...
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-xs font-bold text-slate-700 hover:text-cockpit-navy"
          >
            ← Go Back Now
          </button>
        </div>
      </div>
    </div>
  )
}
