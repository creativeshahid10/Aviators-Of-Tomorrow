'use client'

import {
  ArrowRight,
  BookOpen,
  Calendar,
  IndianRupee,
  Maximize2,
  Pause,
  Play,
  PlaneTakeoff,
  RotateCcw,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { openDemoBookingModal } from '@/components/ui/DemoBookingModal'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { SITE_CONFIG } from '@/lib/constants/site'
import { useSectionVisibility } from '@/lib/hooks/useSectionVisibility'
import { formatINR } from '@/lib/utils'

const FLAGSHIP_TAGS = [
  'Air Navigation',
  'Aviation Meteorology',
  'Air Regulations',
  'Technical General',
  'Technical Specific',
  'WPC RTR(A)',
  '20 Hrs Simulator',
  'Weekly CBT Mocks',
]

/**
 * PixelSquad-inspired high-contrast dark Cockpit showcase card with 2x2 Bento specs,
 * official ₹2,90,000 + Scholarship pricing, and interactive native HTML5 video player.
 */
export function FlagshipCourseBlock() {
  const { ref: sectionRef, isVisible } = useSectionVisibility<HTMLElement>(0.25)
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPausedRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  function togglePlay() {
    const vid = videoRef.current
    if (!vid) return
    if (vid.paused) {
      userPausedRef.current = false
      vid.play().catch(() => undefined)
      setPlaying(true)
    } else {
      userPausedRef.current = true
      vid.pause()
      setPlaying(false)
    }
  }

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    if (!isVisible) {
      if (!vid.paused) {
        vid.pause()
      }
      setPlaying(false)
    } else if (!userPausedRef.current) {
      vid.play().then(() => setPlaying(true)).catch(() => undefined)
    }
  }, [isVisible])

  useEffect(() => {
    const onOtherVideoUnmuted = (e: Event) => {
      const source = (e as CustomEvent<string>).detail
      if (source !== 'flagship') {
        setMuted(true)
        if (videoRef.current) videoRef.current.muted = true
      }
    }
    window.addEventListener('aot:video-unmute', onOtherVideoUnmuted)
    return () => window.removeEventListener('aot:video-unmute', onOtherVideoUnmuted)
  }, [])

  function toggleMute() {
    const vid = videoRef.current
    if (!vid) return
    const nextMuted = !muted
    vid.muted = nextMuted
    setMuted(nextMuted)
    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent('aot:video-unmute', { detail: 'flagship' }))
    }
  }

  function replay() {
    const vid = videoRef.current
    if (!vid) return
    userPausedRef.current = false
    vid.currentTime = 0
    vid.play().catch(() => undefined)
    setPlaying(true)
  }

  function enterFullscreen() {
    const vid = videoRef.current
    if (vid?.requestFullscreen) {
      vid.requestFullscreen().catch(() => undefined)
    }
  }

  return (
    <section ref={sectionRef} id="flagship" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="cockpit-grid-pattern relative overflow-hidden rounded-[24px] border border-slate-700/60 bg-cockpit-navy p-6 text-white shadow-2xl sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Specs & Bento Column */}
            <div className="space-y-6 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                MOST IN-DEMAND PROGRAMME • ALL 6 SUBJECTS
              </span>

              <div className="space-y-2">
                <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                  DGCA CPL Ground School + 20 Hrs Simulator
                </h2>
                <p className="text-base leading-relaxed text-slate-200">
                  Complete 6-subject DGCA classroom &amp; live online programme with immediate Class
                  XII admission scholarship and pathway to a 100% flight-training scholarship.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {FLAGSHIP_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 2x2 Bento Spec Grid */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300">
                    <IndianRupee className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Programme Fee
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      {formatINR(SITE_CONFIG.scholarship.baseFeeInr)}
                    </p>
                    <p className="text-xs font-semibold text-amber-300">
                      From ₹2,20,000 after Class XII scholarship
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
                    <PlaneTakeoff className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Simulator Training
                    </p>
                    <p className="text-sm font-extrabold text-white">20 Hours Included</p>
                    <p className="text-xs text-slate-200">Cockpit procedures &amp; awareness</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Batch Size &amp; Mode
                    </p>
                    <p className="text-sm font-extrabold text-white">Max 10 Students / Batch</p>
                    <p className="text-xs text-slate-200">Dwarka Offline &amp; Live Online</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Next Cohort
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      {SITE_CONFIG.nextBatchRule}
                    </p>
                    <p className="text-xs text-slate-200">100% Job Assistance*</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <GoldCtaButton
                  type="button"
                  onClick={() => openDemoBookingModal('DGCA CPL Ground Classes')}
                  size="lg"
                  className="rounded-full px-8"
                >
                  <span>Claim Scholarship &amp; Book Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </GoldCtaButton>
                <a
                  href="#scholarship"
                  className="inline-flex min-h-[48px] items-center gap-2 text-sm font-bold text-sky-300 hover:text-sky-200"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>View Class XII Scholarship Slabs</span>
                </a>
              </div>
            </div>

            {/* Right Embedded Video Showcase Player */}
            <div className="lg:col-span-6">
              <div className="group relative aspect-video w-full overflow-hidden rounded-[20px] border border-white/15 bg-black shadow-2xl">
                <video
                  ref={videoRef}
                  poster="/videos/aot-simulator-poster.webp"
                  loop
                  muted={muted}
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                >
                  <source src="/videos/aot-simulator.mp4" type="video/mp4" />
                </video>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? 'Pause showcase video' : 'Play showcase video'}
                  className="absolute inset-0 z-10 bg-black/15 transition-colors hover:bg-black/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <span className="absolute bottom-3 left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-cockpit-navy shadow-2xl sm:bottom-4 sm:left-4 sm:h-14 sm:w-14">
                    {playing ? (
                      <Pause className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={enterFullscreen}
                  className="absolute right-3 top-3 z-30 inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3.5 text-xs font-bold text-white backdrop-blur-md hover:bg-black/90 sm:right-4 sm:top-4"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>

                <div className="absolute bottom-3 right-3 z-30 flex flex-col items-end gap-2 sm:bottom-4 sm:right-4">
                  <button
                    type="button"
                    onClick={replay}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3.5 text-xs font-bold text-white backdrop-blur-md hover:bg-black/90"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3.5 text-xs font-bold text-white backdrop-blur-md hover:bg-black/90"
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
              <p className="mt-2.5 text-center text-xs font-medium text-slate-300">
                Official AOT Pilot Briefing • Captain Rohit — DGCA Ground School &amp; 20 Hrs
                Simulator
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
