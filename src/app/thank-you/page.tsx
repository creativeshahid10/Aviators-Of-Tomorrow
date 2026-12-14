import {
  ArrowRight,
  Award,
  CalendarCheck2,
  CheckCircle2,
  MapPin,
  PhoneCall,
  PlaneTakeoff,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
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
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-gradient-to-br from-[#060E1E] via-cockpit-navy to-[#0B2545] pb-16 pt-24 text-white sm:pb-24 md:pt-28 lg:pt-32">
      {/* Ambient Aviation Sky & Gold Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Main Glassmorphic Confirmation Card */}
        <div className="rounded-3xl border border-white/15 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-2xl sm:p-10 lg:p-12">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300 shadow-lg backdrop-blur-md">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </div>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-200">
              <PlaneTakeoff className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              FLIGHT PLAN CONFIRMED
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Thank You{studentName ? `, ${studentName}` : ''}!
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Your counseling &amp; syllabus request for{' '}
              <span className="font-bold text-amber-300">{selectedProgram}</span> has been received
              by our Dwarka Sector 7 Admissions Desk.
            </p>

            {/* Primary Action CTAs */}
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-7 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400 sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Get Instant Details on WhatsApp</span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.phoneE164}`}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20 sm:w-auto"
              >
                <PhoneCall className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* 3-Step Glassmorphic Timeline */}
          <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-sm font-extrabold text-white">1. Quick Callback</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Our senior flight counselor will connect on WhatsApp / phone within 15–30 minutes
                (9 AM – 8 PM IST).
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-sm font-extrabold text-white">2. Scholarship Review</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Check your Class XII slab (₹40,000–₹70,000 off base ₹2,90,000 fee) &amp; NIOS
                eligibility if non-PCM.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-sm font-extrabold text-white">3. Demo &amp; Simulator</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Attend a free live class online or visit D-406, Ramphal Chowk, Sector 7 Dwarka, New
                Delhi.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-slate-300">
            <Link
              href="/programs/dgca-cpl-ground-classes"
              className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200"
            >
              <span>Explore DGCA CPL Ground Classes</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              ← Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
