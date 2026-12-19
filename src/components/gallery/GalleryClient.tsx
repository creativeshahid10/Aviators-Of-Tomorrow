'use client'

import { Check, Play, Share2, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

type PhotoCategory = 'All' | 'Results' | 'Cadets' | 'Cockpit' | 'Fleet'

interface GalleryPhoto {
  id: string
  title: string
  category: Exclude<PhotoCategory, 'All'>
  tag: string
  image: string
  alt: string
}

interface GalleryVideo {
  id: string
  title: string
  subtitle: string
  badge: string
  src: string
  poster: string
  vtt?: string
  durationLabel: string
}

const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'vid-hero',
    title: 'Capt. Siya — DGCA Navigation Intensive & Simulator Mastery',
    subtitle:
      'How Aviators Of Tomorrow transforms complex DGCA Air Navigation concepts into practical simulator training in 10-student micro batches.',
    badge: 'Featured • Capt. Siya',
    src: '/videos/aot-hero.mp4',
    poster: '/videos/aot-hero-poster.webp',
    vtt: '/videos/aot-hero.vtt',
    durationLabel: '0:48',
  },
  {
    id: 'vid-sim',
    title: 'DGCA CPL Ground School & Flight Simulator Orientation',
    subtitle:
      'Inside our 6-subject DGCA CPL Ground School in Dwarka Sector 7 with 30 hours of hands-on cockpit simulator orientation.',
    badge: 'Campus & Simulator',
    src: '/videos/aot-simulator.mp4',
    poster: '/videos/aot-simulator-poster.webp',
    vtt: '/videos/aot-simulator.vtt',
    durationLabel: '0:38',
  },
  {
    id: 'drive-vid-01',
    title: 'Rajat Chaturvedi — From AOT Classroom to Cockpit',
    subtitle: 'AOT cadet journey and real training experience shared by @rajatchaturvedi_18.',
    badge: 'Cadet Story',
    src: '/videos/gallery/aot-drive-vid-01.mp4',
    poster: '/videos/gallery/aot-drive-vid-01-poster.webp',
    durationLabel: '0:40',
  },
  {
    id: 'drive-vid-03',
    title: 'AOT Student Flight Training & Ground Prep Reel',
    subtitle: 'Inside look at cadet discipline, briefings, and flight readiness at AOT.',
    badge: 'Training Reel',
    src: '/videos/gallery/aot-drive-vid-03.mp4',
    poster: '/videos/gallery/aot-drive-vid-03-poster.webp',
    durationLabel: '0:59',
  },
  {
    id: 'drive-vid-05',
    title: 'DGCA Exam Strategy & Mentor Guidance',
    subtitle: 'How structured 10-student micro batches accelerate DGCA CPL clearance.',
    badge: 'Mentorship',
    src: '/videos/gallery/aot-drive-vid-05.mp4',
    poster: '/videos/gallery/aot-drive-vid-05-poster.webp',
    durationLabel: '0:44',
  },
  {
    id: 'drive-vid-07',
    title: 'Cadet Pilot Journey & Solo Milestone',
    subtitle: 'Celebrating AOT cadets progressing from ground school to flying solo.',
    badge: 'Solo Milestone',
    src: '/videos/gallery/aot-drive-vid-07.mp4',
    poster: '/videos/gallery/aot-drive-vid-07-poster.webp',
    durationLabel: '0:49',
  },
  {
    id: 'drive-vid-08',
    title: 'Airline Cadet & Interview Preparation',
    subtitle: 'Real airline-standard technical, HR, and simulator prep at Dwarka Sector 7.',
    badge: 'Airline Prep',
    src: '/videos/gallery/aot-drive-vid-08.mp4',
    poster: '/videos/gallery/aot-drive-vid-08-poster.webp',
    durationLabel: '0:48',
  },
  {
    id: 'drive-vid-09',
    title: 'Student Testimonial & DGCA Clearance Story',
    subtitle: 'First-hand feedback from Aviators Of Tomorrow ground school students.',
    badge: 'Testimonial',
    src: '/videos/gallery/aot-drive-vid-09.mp4',
    poster: '/videos/gallery/aot-drive-vid-09-poster.webp',
    durationLabel: '0:49',
  },
  {
    id: 'drive-vid-11',
    title: 'Flight Deck & Navigation Practical Briefing',
    subtitle: 'Hands-on navigation plotting, charts, and cockpit procedures.',
    badge: 'Navigation Lab',
    src: '/videos/gallery/aot-drive-vid-11.mp4',
    poster: '/videos/gallery/aot-drive-vid-11-poster.webp',
    durationLabel: '0:39',
  },
  {
    id: 'drive-vid-12',
    title: 'AOT Cadet Life & Daily Ground School Routine',
    subtitle: 'Behind the scenes with our Dwarka campus student batches.',
    badge: 'Campus Life',
    src: '/videos/gallery/aot-drive-vid-12.mp4',
    poster: '/videos/gallery/aot-drive-vid-12-poster.webp',
    durationLabel: '0:49',
  },
  {
    id: 'drive-vid-13',
    title: 'Complete Pilot Training Roadmap & Q&A',
    subtitle: 'Detailed walkthrough of DGCA exams, medicals, and flying school steps.',
    badge: 'Full Briefing',
    src: '/videos/gallery/aot-drive-vid-13.mp4',
    poster: '/videos/gallery/aot-drive-vid-13-poster.webp',
    durationLabel: '1:45',
  },
  {
    id: 'drive-vid-14',
    title: 'Cockpit Simulator & Instrument Orientation',
    subtitle: 'Building instrument scan accuracy before heading to flying training.',
    badge: 'Simulator',
    src: '/videos/gallery/aot-drive-vid-14.mp4',
    poster: '/videos/gallery/aot-drive-vid-14-poster.webp',
    durationLabel: '0:24',
  },
  {
    id: 'drive-vid-15',
    title: 'AOT Alumni & Airline Selection Highlights',
    subtitle: 'Stories of AOT graduates flying with leading Indian carriers.',
    badge: 'Alumni',
    src: '/videos/gallery/aot-drive-vid-15.mp4',
    poster: '/videos/gallery/aot-drive-vid-15-poster.webp',
    durationLabel: '0:58',
  },
  {
    id: 'drive-vid-16',
    title: 'From Classroom Concepts to Real Flying',
    subtitle: 'Why conceptual clarity with Airline Captains makes all the difference.',
    badge: 'Captain Mentors',
    src: '/videos/gallery/aot-drive-vid-16.mp4',
    poster: '/videos/gallery/aot-drive-vid-16-poster.webp',
    durationLabel: '0:40',
  },
  {
    id: 'drive-vid-02',
    title: 'Quick Campus & Cadet Highlight #1',
    subtitle: 'Short highlight clip from Aviators Of Tomorrow training floor.',
    badge: 'Highlight',
    src: '/videos/gallery/aot-drive-vid-02.mp4',
    poster: '/videos/gallery/aot-drive-vid-02-poster.webp',
    durationLabel: '0:06',
  },
  {
    id: 'drive-vid-04',
    title: 'Quick Campus & Cadet Highlight #2',
    subtitle: 'Short aviation training glimpse with AOT student pilots.',
    badge: 'Highlight',
    src: '/videos/gallery/aot-drive-vid-04.mp4',
    poster: '/videos/gallery/aot-drive-vid-04-poster.webp',
    durationLabel: '0:10',
  },
  {
    id: 'drive-vid-06',
    title: 'Quick Campus & Cadet Highlight #3',
    subtitle: 'Focused ground school & simulator briefing clip.',
    badge: 'Highlight',
    src: '/videos/gallery/aot-drive-vid-06.mp4',
    poster: '/videos/gallery/aot-drive-vid-06-poster.webp',
    durationLabel: '0:16',
  },
  {
    id: 'drive-vid-10',
    title: 'Quick Campus & Cadet Highlight #4',
    subtitle: 'Aviation training moments at Aviators Of Tomorrow.',
    badge: 'Highlight',
    src: '/videos/gallery/aot-drive-vid-10.mp4',
    poster: '/videos/gallery/aot-drive-vid-10-poster.webp',
    durationLabel: '0:12',
  },
]

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'drive-photo-08',
    title: 'Shourya Anand — 90% in Aviation Meteorology',
    category: 'Results',
    tag: '90% Score • DGCA',
    image: '/images/gallery/aot-drive-photo-08.webp',
    alt: 'Congratulations poster for AOT student Shourya Anand scoring 90 in DGCA Aviation Meteorology',
  },
  {
    id: 'drive-photo-09',
    title: 'Abhishek Malik — 95+ in DGCA Exams',
    category: 'Results',
    tag: '95+ Score • DGCA',
    image: '/images/gallery/aot-drive-photo-09.webp',
    alt: 'AOT student Abhishek Malik celebrating 95+ score in DGCA Pilot Examinations',
  },
  {
    id: 'drive-photo-10',
    title: 'AOT Student Milestone & Results Showcase',
    category: 'Results',
    tag: 'Result Milestone',
    image: '/images/gallery/aot-drive-photo-10.webp',
    alt: 'Aviators Of Tomorrow student milestone and DGCA exam success highlight',
  },
  {
    id: 'drive-photo-01',
    title: 'AOT Cadet & Campus Highlight #1',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-01.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 1',
  },
  {
    id: 'drive-photo-02',
    title: 'AOT Cadet & Campus Highlight #2',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-02.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 2',
  },
  {
    id: 'drive-photo-03',
    title: 'AOT Cadet & Campus Highlight #3',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-03.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 3',
  },
  {
    id: 'drive-photo-04',
    title: 'AOT Cadet & Campus Highlight #4',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-04.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 4',
  },
  {
    id: 'drive-photo-05',
    title: 'AOT Cadet & Campus Highlight #5',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-05.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 5',
  },
  {
    id: 'drive-photo-06',
    title: 'AOT Cadet & Campus Highlight #6',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-06.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 6',
  },
  {
    id: 'drive-photo-07',
    title: 'AOT Cadet & Campus Highlight #7',
    category: 'Results',
    tag: 'AOT Campus',
    image: '/images/gallery/aot-drive-photo-07.webp',
    alt: 'Aviators Of Tomorrow student and campus highlight photo 7',
  },
  {
    id: 'sq-1',
    title: 'Commercial Pilot Readiness • Line & Apron',
    category: 'Cadets',
    tag: 'Indian Student Pilot',
    image: '/images/bento-sq-1.webp',
    alt: 'Confident young Indian student pilot in crisp white uniform beside commercial airliner',
  },
  {
    id: 'sq-2',
    title: '30-Hour Glass Cockpit Simulator',
    category: 'Cockpit',
    tag: 'Included in Course',
    image: '/images/bento-sq-2.webp',
    alt: 'Indian student pilot wearing aviation headset inside modern glass-cockpit flight simulator',
  },
  {
    id: 'sq-3',
    title: 'DGCA CPL Micro-Batch Classroom',
    category: 'Cadets',
    tag: '10 Students / Batch',
    image: '/images/bento-sq-3.webp',
    alt: 'Cadet pilots in white uniform listening attentively in modern DGCA ground school classroom',
  },
  {
    id: 'sq-4',
    title: 'IndiGo, Air India & Akasa Track',
    category: 'Fleet',
    tag: 'Airline Preparation',
    image: '/images/bento-sq-4.webp',
    alt: 'Three modern Indian commercial narrow-body airliners parked side by side on sunny airport apron',
  },
  {
    id: 'sq-5',
    title: 'Solo Flight Logbook & Pre-Flight',
    category: 'Cadets',
    tag: 'Cessna 172 Skyhawk',
    image: '/images/bento-sq-5.webp',
    alt: 'Indian female cadet pilot in uniform holding flight logbook beside Cessna 172 training aircraft',
  },
  {
    id: 'sq-6',
    title: 'Airbus A320 Avionics & Thrust Drills',
    category: 'Cockpit',
    tag: 'Glass Cockpit',
    image: '/images/bento-sq-6.webp',
    alt: 'Inside Airbus A320 simulator cockpit with cadet pilot hands on sidestick and thrust levers',
  },
  {
    id: 'sq-7',
    title: 'Cadet Apron Walk & Flight Dispatch',
    category: 'Cadets',
    tag: 'Line Discipline',
    image: '/images/bento-sq-7.webp',
    alt: 'Two Indian student pilots in white uniforms walking with flight bags on airport apron',
  },
  {
    id: 'sq-8',
    title: 'Air Navigation & RTR(A) Briefing',
    category: 'Cockpit',
    tag: 'Charts & E6B',
    image: '/images/bento-sq-8.webp',
    alt: 'Indian student pilot wearing aviation headset studying sectional navigation chart with E6B',
  },
  {
    id: 'sq-9',
    title: 'Single-Engine Trainer Fleet Lineup',
    category: 'Fleet',
    tag: 'Cessna & Diamond',
    image: '/images/bento-sq-9.webp',
    alt: 'Lineup of modern white Cessna 172 and Diamond training aircraft parked on flying club apron',
  },
  {
    id: 'sq-10',
    title: 'Flying Club & Ramp Operations',
    category: 'Fleet',
    tag: 'DGCA Standards',
    image: '/images/bento-sq-10.webp',
    alt: 'Commercial and training aircraft fleet at sunny aviation apron',
  },
  {
    id: 'wide-1',
    title: 'Dwarka Sector 7 Ground School Briefing',
    category: 'Cadets',
    tag: 'Offline & Live',
    image: '/images/bento-classroom.webp',
    alt: 'Aviators Of Tomorrow Dwarka Sector 7 ground school classroom session',
  },
  {
    id: 'wide-2',
    title: 'Glass-Cockpit Instrument Orientation',
    category: 'Cockpit',
    tag: 'Avionics Lab',
    image: '/images/bento-sim-cockpit.webp',
    alt: 'Modern glass-cockpit flight simulator instrument panel and avionics display',
  },
  {
    id: 'wide-3',
    title: 'Multi-Crew Cockpit Procedures',
    category: 'Cockpit',
    tag: 'MCC & CRM',
    image: '/images/bento-cockpit.webp',
    alt: 'Flight deck cockpit controls and avionics during multi-crew training',
  },
  {
    id: 'wide-4',
    title: 'Commercial Airline Ramp & Apron',
    category: 'Fleet',
    tag: 'Line Operations',
    image: '/images/bento-airlines-apron.webp',
    alt: 'Commercial airliners parked on airport apron for line operations',
  },
]

const PHOTO_TABS: Exclude<PhotoCategory, 'All'>[] = ['Results', 'Cadets', 'Cockpit', 'Fleet']

export function GalleryClient() {
  const [mediaMode, setMediaMode] = useState<'all' | 'videos' | 'photos'>('all')
  const [activeTab, setActiveTab] = useState<PhotoCategory>('All')
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleShare = async (itemId: string, title: string) => {
    const url = `${window.location.origin}/gallery#${itemId}`
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title,
          text: `${title} — Aviators Of Tomorrow`,
          url,
        })
        return
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(url)
        setCopiedId(itemId)
        window.setTimeout(() => {
          setCopiedId((prev) => (prev === itemId ? null : prev))
        }, 2000)
      }
    } catch {
      // Ignore user-cancelled share sheet
    }
  }

  const filteredPhotos =
    activeTab === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === activeTab)

  useEffect(() => {
    if (!lightboxPhoto) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxPhoto])

  return (
    <div className="space-y-8">
      {/* Unified Single Top Bar: Left (All / Videos / Photos) + Right (Results / Cadets / Cockpit / Fleet) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div
          role="tablist"
          aria-label="Filter media type"
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mediaMode === 'all' && activeTab === 'All'}
            onClick={() => {
              setMediaMode('all')
              setActiveTab('All')
            }}
            className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold transition-all ${
              mediaMode === 'all' && activeTab === 'All'
                ? 'bg-cockpit-navy text-white shadow-sm'
                : 'text-cockpit-navy hover:bg-white'
            }`}
          >
            All
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mediaMode === 'videos'}
            onClick={() => {
              setMediaMode('videos')
              setActiveTab('All')
            }}
            className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold transition-all ${
              mediaMode === 'videos'
                ? 'bg-cockpit-navy text-white shadow-sm'
                : 'text-cockpit-navy hover:bg-white'
            }`}
          >
            {GALLERY_VIDEOS.length} Videos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mediaMode === 'photos' && activeTab === 'All'}
            onClick={() => {
              setMediaMode('photos')
              setActiveTab('All')
            }}
            className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold transition-all ${
              mediaMode === 'photos' && activeTab === 'All'
                ? 'bg-cockpit-navy text-white shadow-sm'
                : 'text-cockpit-navy hover:bg-white'
            }`}
          >
            {GALLERY_PHOTOS.length} Photos
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery categories"
          className="flex flex-wrap items-center gap-1.5"
        >
          {PHOTO_TABS.map((tab) => {
            const active = mediaMode === 'photos' && activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMediaMode('photos')
                  setActiveTab(tab)
                }}
                className={`min-h-[36px] rounded-full border px-3.5 text-xs font-bold transition-all ${
                  active
                    ? 'border-cockpit-navy bg-cockpit-navy text-white shadow-sm'
                    : 'border-slate-200 bg-white text-cockpit-navy hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* Videos Masonry */}
      {mediaMode !== 'photos' ? (
      <section aria-label="Videos" className="space-y-4">

        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {GALLERY_VIDEOS.map((vid) => (
            <article
              key={vid.id}
              id={vid.id}
              className="break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="relative bg-slate-950">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster={vid.poster}
                  className="block h-auto w-full"
                >
                  <source src={vid.src} type="video/mp4" />
                  {vid.vtt ? (
                    <track kind="captions" src={vid.vtt} srcLang="en" label="Captions" />
                  ) : null}
                </video>
                <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                  <Play className="h-3 w-3 text-amber-400" aria-hidden="true" />
                  {vid.durationLabel}
                </span>
                <button
                  type="button"
                  onClick={() => handleShare(vid.id, vid.title)}
                  aria-label={`Share ${vid.title}`}
                  className="absolute right-3 top-3 inline-flex min-h-[34px] items-center gap-1 rounded-full border border-white/25 bg-slate-950/75 px-2.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:bg-slate-900"
                >
                  {copiedId === vid.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      ) : null}

      {/* Photos Masonry */}
      {mediaMode !== 'videos' ? (
      <section aria-label="Photos">
        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className="group relative w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(item)}
                aria-label={`View ${item.title}`}
                className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={800}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="block h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <button
                type="button"
                onClick={() => handleShare(item.id, item.title)}
                aria-label={`Share ${item.title}`}
                className="absolute right-3 top-3 inline-flex min-h-[34px] items-center gap-1 rounded-full border border-white/30 bg-slate-950/70 px-2.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:bg-slate-900"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>
      ) : null}

      {/* Frosted-Glass Photo Lightbox */}
      {lightboxPhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPhoto(null)
          }}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-2xl backdrop-blur-2xl">
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-900 shadow-md transition hover:bg-slate-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative aspect-square max-h-[70vh] w-full bg-slate-950">
              <Image
                src={lightboxPhoto.image}
                alt={lightboxPhoto.alt}
                width={1024}
                height={1024}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-4">
              <span className="text-xs font-bold text-slate-700">Aviators Of Tomorrow</span>
              <button
                type="button"
                onClick={() => handleShare(lightboxPhoto.id, lightboxPhoto.title)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 text-xs font-bold text-cockpit-navy transition hover:bg-slate-100"
              >
                {copiedId === lightboxPhoto.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
