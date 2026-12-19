'use client'

import {
  ArrowRight,
  GraduationCap,
  Headset,
  Mic,
  Play,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { openDemoBookingModal } from '@/components/ui/DemoBookingModal'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { openPilotCounselorVoice } from '@/components/voice/DograhVoiceWidget'
import { SITE_CONFIG } from '@/lib/constants/site'
import { useSectionVisibility } from '@/lib/hooks/useSectionVisibility'
import { buildWhatsAppLink } from '@/lib/utils'

const SUGGESTED_QUESTIONS = [
  'Can I become a pilot without Maths in 12th?',
  'How does the Class XII Scholarship work?',
  'How to prepare for IndiGo & Air India CPP?',
]

/**
 * PixelSquad-style asymmetric Hero section with desktop/mobile video stage,
 * 3-KPI trust strip, floating AI Pilot Counselor widget, and Career Guidance bar.
 */
export function HeroSection() {
  const { ref: sectionRef, isVisible } = useSectionVisibility<HTMLElement>(0.2)
  const desktopVideoRef = useRef<HTMLVideoElement>(null)
  const mobileVideoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  const syncSingleActiveVideo = useCallback(
    (nextMuted: boolean) => {
      if (typeof window === 'undefined') return
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches
      const active = isDesktop ? desktopVideoRef.current : mobileVideoRef.current
      const inactive = isDesktop ? mobileVideoRef.current : desktopVideoRef.current

      if (inactive) {
        inactive.muted = true
        inactive.pause()
      }
      if (active) {
        active.muted = nextMuted
        if (!isVisible) {
          active.pause()
        } else if (active.paused) {
          active.play().catch(() => undefined)
        }
      }
    },
    [isVisible]
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    syncSingleActiveVideo(muted)

    const onViewportChange = () => syncSingleActiveVideo(muted)
    const onOtherVideoUnmuted = (e: Event) => {
      const source = (e as CustomEvent<string>).detail
      if (source !== 'hero') {
        setMuted(true)
        syncSingleActiveVideo(true)
      }
    }

    mediaQuery.addEventListener('change', onViewportChange)
    window.addEventListener('aot:video-unmute', onOtherVideoUnmuted)
    return () => {
      mediaQuery.removeEventListener('change', onViewportChange)
      window.removeEventListener('aot:video-unmute', onOtherVideoUnmuted)
    }
  }, [muted, syncSingleActiveVideo])

  function toggleMute() {
    const nextMuted = !muted
    setMuted(nextMuted)
    syncSingleActiveVideo(nextMuted)
    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent('aot:video-unmute', { detail: 'hero' }))
    }
  }

  function replayVideos() {
    if (typeof window === 'undefined') return
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    const active = isDesktop ? desktopVideoRef.current : mobileVideoRef.current
    const inactive = isDesktop ? mobileVideoRef.current : desktopVideoRef.current

    if (inactive) {
      inactive.muted = true
      inactive.pause()
    }
    if (active) {
      active.currentTime = 0
      active.muted = muted
      active.play().catch(() => undefined)
    }
  }

  const whatsappUrl = buildWhatsAppLink(
    SITE_CONFIG.phoneE164,
    'Hi Aviators Of Tomorrow, I need pilot career guidance for DGCA Ground School & 2027 Scholarship.'
  )

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white lg:min-h-[800px]">
      {/* Centered Full-Screen Background Video Stage (~90% scale with 4-sided circular white radial vignette) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[165px] top-[72px] z-0 hidden overflow-hidden lg:flex lg:items-end lg:justify-center">
        <div className="relative aspect-video h-full max-w-[90%]">
          <video
            ref={desktopVideoRef}
            src="/videos/aot-hero.mp4"
            poster="/videos/aot-hero-poster.webp"
            autoPlay
            loop
            muted={muted}
            playsInline
            preload="metadata"
            onPlay={() => syncSingleActiveVideo(muted)}
            className="h-full w-full object-contain object-bottom"
          >
            <track kind="captions" src="/videos/aot-hero.vtt" srcLang="en" label="Captions" />
          </video>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.5 z-10"
            style={{
              background:
                'linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.45) 3%, rgba(255,255,255,0) 7%), linear-gradient(to top, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.58) 2.5%, rgba(255,255,255,0.24) 5.5%, rgba(255,255,255,0.06) 8.5%, rgba(255,255,255,0) 11%), linear-gradient(90deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.25) 3%, rgba(255,255,255,0) 6%, rgba(255,255,255,0) 94%, rgba(255,255,255,0.25) 97%, rgba(255,255,255,0.75) 100%)',
            }}
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_20%,rgba(14,165,233,0.10),rgba(245,158,11,0.04)_40%,transparent_72%)] lg:hidden"
      />

      <div className="relative mx-auto max-w-[1480px] px-4 pb-10 pt-24 sm:px-6 md:pt-32 lg:px-8 lg:pb-12 lg:pt-36">
        <div className="pointer-events-auto absolute bottom-[170px] right-8 z-30 hidden items-center gap-2.5 lg:flex xl:right-[420px]">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-4 text-xs font-bold text-white shadow-lg backdrop-blur-md transition-colors hover:bg-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-sky-300" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            )}
            <span>{muted ? 'Unmute' : 'Mute'}</span>
          </button>

          <button
            type="button"
            onClick={replayVideos}
            aria-label="Replay video"
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-4 text-xs font-bold text-white shadow-lg backdrop-blur-md transition-colors hover:bg-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <RotateCcw className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>

        <div className="relative z-30 grid items-center gap-8 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="relative z-30 space-y-5 lg:col-span-6">
            <div className="inline-flex items-center rounded-full bg-hero-pill px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.03em] text-cockpit-navy sm:px-4 sm:text-xs sm:tracking-[0.04em]">
              <span>#1 DGCA GROUND SCHOOL • DWARKA SEC 7 &amp; LIVE ONLINE</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
              Clear DGCA Exams Directly From{' '}
              <span className="aot-hero-headline-gradient inline-block cursor-default bg-[length:200%_100%] bg-left bg-clip-text text-transparent transition-[background-position] duration-700 ease-out hover:bg-right">
                Airline Captains
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Master all 6 DGCA subjects, 30 hours of simulator training &amp; airline cadet
              preparation in focused {SITE_CONFIG.stats.batchSize} micro batches. Up to 100%
              Progressive Scholarship available.
            </p>

            {/* Mobile Video Stage */}
            <div className="relative -mx-4 aspect-[720/590] overflow-hidden sm:mx-0 sm:rounded-2xl lg:hidden">
              <video
                ref={mobileVideoRef}
                src="/videos/aot-hero-mobile.mp4"
                poster="/videos/aot-hero-mobile-poster.webp"
                autoPlay
                loop
                muted={muted}
                playsInline
                preload="metadata"
                onPlay={() => syncSingleActiveVideo(muted)}
                className="h-full w-full object-cover object-bottom"
              >
                <track kind="captions" src="/videos/aot-hero.vtt" srcLang="en" label="Captions" />
              </video>
              <div className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2">
                <button
                  type="button"
                  onClick={replayVideos}
                  className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-3.5 text-xs font-bold text-white backdrop-blur-md"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  <span>Replay</span>
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-3.5 text-xs font-bold text-white backdrop-blur-md"
                >
                  {muted ? (
                    <VolumeX className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  )}
                  <span>{muted ? 'Unmute' : 'Mute'}</span>
                </button>
              </div>
            </div>

            {/* 3-KPI Trust Strip */}
            <div className="grid max-w-xl grid-cols-3 divide-x divide-slate-300/90 py-1">
              <div className="flex flex-col items-center pr-3 text-center sm:flex-row sm:items-center sm:gap-3 sm:pr-5 sm:text-left">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 shrink-0 text-cockpit-navy sm:h-7 sm:w-7"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="9.5" r="6" />
                  <polygon points="12 6.8 12.85 8.55 14.8 8.83 13.4 10.2 13.73 12.1 12 11.2 10.27 12.1 10.6 10.2 9.2 8.83 11.15 8.55 12 6.8" />
                  <path d="M8.5 14.5 7 21l5-2.5L17 21l-1.5-6.5" />
                </svg>
                <div>
                  <p className="text-base font-extrabold leading-tight text-cockpit-navy sm:text-lg">
                    {SITE_CONFIG.stats.experience}
                  </p>
                  <p className="text-xs font-medium text-slate-700 sm:text-[13px]">Airline Exp.</p>
                </div>
              </div>

              <div className="flex flex-col items-center px-3 text-center sm:flex-row sm:items-center sm:gap-3 sm:px-5 sm:text-left">
                <GraduationCap
                  className="h-6 w-6 shrink-0 text-cockpit-navy sm:h-7 sm:w-7"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-extrabold leading-tight text-cockpit-navy sm:text-lg">
                    {SITE_CONFIG.stats.passRate}
                  </p>
                  <p className="text-xs font-medium text-slate-700 sm:text-[13px]">Success Track</p>
                </div>
              </div>

              <div className="flex flex-col items-center pl-3 text-center sm:flex-row sm:items-center sm:gap-3 sm:pl-5 sm:text-left">
                <Star
                  className="h-6 w-6 shrink-0 fill-hero-star text-aviation-gold sm:h-7 sm:w-7"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-extrabold leading-tight text-cockpit-navy sm:text-lg">
                    {SITE_CONFIG.stats.rating}
                  </p>
                  <p className="text-xs font-medium text-slate-700 sm:text-[13px]">Google Rating</p>
                </div>
              </div>
            </div>

            {/* Dual Pill CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <GoldCtaButton
                type="button"
                onClick={() => openDemoBookingModal()}
                size="lg"
                className="rounded-full px-8"
              >
                <span>Book Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </GoldCtaButton>

              <a
                href="#flagship"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-cockpit-navy shadow-sm transition-all hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-800">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                <span>Watch Academy Showcase</span>
              </a>
            </div>
          </div>

          {/* Right Floating Interactive Pilot Counselor Card */}
          <div className="hidden lg:col-span-6 lg:-mt-5 lg:flex lg:justify-end lg:self-start">
            <div className="w-full max-w-[360px] rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-amber-400">
                    <Image
                      src="/images/capt-siya.webp"
                      alt="Capt. Siya Admissions Counselor"
                      width={40}
                      height={40}
                      className="h-full w-full object-cover object-top"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-white bg-emerald-500"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-cockpit-navy">Capt. Siya</p>
                    <p className="text-[11px] font-medium text-slate-700">
                      AOT Pilot Counselor
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  Ready to talk
                </span>
              </div>

              <div className="mt-4 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-700">
                  <Mic className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                  Start a live pilot counseling conversation on courses, fees &amp; Class XII
                  scholarships.
                </p>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-center text-[10px] font-extrabold uppercase tracking-widest text-slate-600">
                  Suggested Questions
                </p>
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => openPilotCounselorVoice(q)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-left text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                  >
                    <span>{q}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-700" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openPilotCounselorVoice()}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cockpit-navy via-cockpit-deep to-aviation-sky px-4 text-sm font-bold text-white shadow-lg transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <Mic className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>Start Voice Conversation</span>
              </button>
            </div>
          </div>
        </div>

        {/* Career Guidance Anchor Bar Directly Beneath Hero (shifted 50px lower on desktop) */}
        <div className="relative z-20 mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:flex-row sm:items-center sm:px-6 lg:mt-[82px]">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-800">
              <Headset className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-cockpit-navy sm:text-base">
                Need Pilot Career Guidance?
              </p>
              <p className="text-xs text-slate-700 sm:text-sm">
                Speak to our Dwarka Sector 7 counselors for 12th eligibility, Class 2 Medicals &amp;
                scholarship slabs.
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cockpit-navy to-aviation-sky px-6 text-sm font-bold text-white shadow-md transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 sm:w-auto"
          >
            <span>Talk to Counselor</span>
            <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
          </a>
        </div>
      </div>
    </section>
  )
}
