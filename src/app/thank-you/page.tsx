import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  MapPin,
  PhoneCall,
  PlaneTakeoff,
  X,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ThankYouRedirectTimer } from '@/components/ui/ThankYouRedirectTimer'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildWhatsAppLink } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Thank You | Aviators Of Tomorrow',
  description:
    'Your pilot training counseling and demo class request has been received by Aviators Of Tomorrow.',
  robots: {
    index: false,
    follow: true,
  },
}

interface ThankYouPageProps {
  searchParams: Promise<{ program?: string; name?: string }>
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { program, name } = await searchParams
  const selectedProgram = program?.trim() || 'DGCA CPL Ground Classes'
  const studentName = name?.trim()

  const waHref = buildWhatsAppLink(
    SITE_CONFIG.phoneE164,
    `Hi Aviators Of Tomorrow team, I just submitted an enquiry for ${selectedProgram}. Please share batch & scholarship details.`
  )

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center bg-slate-100/80 px-4 py-12 pt-24 backdrop-blur-sm sm:px-6">
      {/* Subtle Light Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(14,165,233,0.12),rgba(245,158,11,0.08)_45%,transparent_75%)]"
      />

      {/* Compact Glassmorphic Popup Card (Matches Book Free Demo Modal Size) */}
      <div className="relative w-full max-w-lg rounded-3xl border border-white/80 bg-white/85 p-6 text-slate-900 shadow-2xl backdrop-blur-2xl sm:p-8">
        <Link
          href="/"
          aria-label="Close and return to homepage"
          className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-100"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Link>

        <div className="flex flex-col items-center text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-sm">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>

          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-sky-900">
            <PlaneTakeoff className="h-3 w-3 text-amber-600" aria-hidden="true" />
            FLIGHT PLAN CONFIRMED
          </span>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-cockpit-navy sm:text-3xl">
            Thank You{studentName ? `, ${studentName}` : ''}!
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Your counseling &amp; syllabus request for{' '}
            <span className="font-bold text-cockpit-navy">{selectedProgram}</span> has been received
            by our Dwarka Sector 7 Admissions Desk.
          </p>

          {/* WhatsApp & Call CTAs */}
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-bold text-cockpit-navy shadow-sm transition hover:bg-slate-50"
            >
              <PhoneCall className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* 1, 2, 3 Titles Only (No Details) */}
        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-200/80 pt-4 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-2.5 py-2.5 text-center shadow-sm">
            <CalendarCheck2 className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
            <span className="text-xs font-extrabold text-cockpit-navy">1. Quick Callback</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-2.5 py-2.5 text-center shadow-sm">
            <Award className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span className="text-xs font-extrabold text-cockpit-navy">2. Scholarship Review</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-2.5 py-2.5 text-center shadow-sm">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span className="text-xs font-extrabold text-cockpit-navy">3. Demo &amp; Simulator</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center text-center">
          <ThankYouRedirectTimer seconds={3} fallbackPath="/" />
        </div>
      </div>
    </section>
  )
}
