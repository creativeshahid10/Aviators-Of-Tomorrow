'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { openDemoBookingModal } from '@/components/ui/DemoBookingModal'
import { SectionHeading } from '@/components/ui/SectionHeading'

type GalleryCategory = 'All' | 'Cadet Pilots' | 'Cockpit & Sim' | 'Fleet & Apron'

interface BentoItem {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  tag: string
  image: string
  alt: string
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'sq-1',
    title: 'Commercial Pilot Readiness • Line & Apron',
    category: 'Cadet Pilots',
    tag: 'Indian Student Pilot',
    image: '/images/bento-sq-1.webp',
    alt: 'Confident young Indian student pilot in crisp white uniform with aviator sunglasses beside commercial airliner',
  },
  {
    id: 'sq-2',
    title: '20-Hour Glass Cockpit Simulator',
    category: 'Cockpit & Sim',
    tag: 'Included in Course',
    image: '/images/bento-sq-2.webp',
    alt: 'Indian student pilot wearing aviation headset inside modern glass-cockpit flight simulator facing runway',
  },
  {
    id: 'sq-3',
    title: 'DGCA CPL Micro-Batch Classroom',
    category: 'Cadet Pilots',
    tag: '10 Students / Batch',
    image: '/images/bento-sq-3.webp',
    alt: 'Indian male and female cadet pilots in white uniform listening attentively in modern DGCA ground school classroom',
  },
  {
    id: 'sq-4',
    title: 'IndiGo, Air India & Akasa Track',
    category: 'Fleet & Apron',
    tag: 'Airline Preparation',
    image: '/images/bento-sq-4.webp',
    alt: 'Three modern Indian commercial narrow-body airliners parked side by side on sunny airport apron',
  },
  {
    id: 'sq-5',
    title: 'Solo Flight Logbook & Pre-Flight',
    category: 'Cadet Pilots',
    tag: 'Cessna 172 Skyhawk',
    image: '/images/bento-sq-5.webp',
    alt: 'Smiling Indian female cadet pilot in uniform holding flight logbook beside Cessna 172 training aircraft',
  },
  {
    id: 'sq-6',
    title: 'Airbus A320 Avionics & Thrust Drills',
    category: 'Cockpit & Sim',
    tag: 'Glass Cockpit',
    image: '/images/bento-sq-6.webp',
    alt: 'Close-up inside Airbus A320 simulator cockpit with cadet pilot hands on sidestick and thrust levers',
  },
  {
    id: 'sq-7',
    title: 'Cadet Apron Walk & Flight Dispatch',
    category: 'Cadet Pilots',
    tag: 'Line Discipline',
    image: '/images/bento-sq-7.webp',
    alt: 'Two Indian student pilots in white uniforms walking with flight bags on airport apron',
  },
  {
    id: 'sq-8',
    title: 'Air Navigation & WPC RTR(A) Briefing',
    category: 'Cockpit & Sim',
    tag: 'Charts & E6B',
    image: '/images/bento-sq-8.webp',
    alt: 'Indian student pilot wearing aviation headset studying sectional navigation chart with E6B flight computer',
  },
  {
    id: 'sq-9',
    title: 'Single-Engine Trainer Fleet Lineup',
    category: 'Fleet & Apron',
    tag: 'Cessna & Diamond',
    image: '/images/bento-sq-9.webp',
    alt: 'Lineup of modern white Cessna 172 and Diamond training aircraft parked on flying club apron',
  },
  {
    id: 'sq-10',
    title: 'Flying Club & Ramp Operations',
    category: 'Fleet & Apron',
    tag: 'DGCA Standards',
    image: '/images/bento-sq-10.webp',
    alt: 'Commercial and training aircraft fleet at sunny aviation apron',
  },
]

const FILTER_TABS: GalleryCategory[] = ['All', 'Cadet Pilots', 'Cockpit & Sim', 'Fleet & Apron']

/**
 * Clean 1:1 square portfolio gallery grid with category filter tabs
 * showcasing 10 high-resolution Indian cadet pilot, cockpit simulator, and fleet photos.
 */
export function CampusBentoGrid() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('All')

  const filtered =
    activeTab === 'All'
      ? BENTO_ITEMS
      : BENTO_ITEMS.filter((item) => item.category === activeTab)

  return (
    <section className="bg-slate-50/70 py-14 sm:py-20">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          align="center"
          eyebrow="REAL STUDENT PILOTS & COCKPIT TRAINING"
          title="Inside the Aviators Of Tomorrow Experience"
          description="From Dwarka ground school classrooms and 20-hour cockpit simulators to solo cross-country flights."
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`min-h-[44px] rounded-full px-5 text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 ${
                activeTab === tab
                  ? 'bg-cockpit-navy text-white shadow-md'
                  : 'border border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={800}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {item.tag}
                </span>
                <div className="absolute inset-x-3 bottom-3">
                  <p className="line-clamp-2 text-xs font-extrabold leading-snug text-white sm:text-sm">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => openDemoBookingModal('Dwarka Campus Visit')}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-bold text-cockpit-navy shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
          >
            <span>Schedule a Live Classroom &amp; Simulator Tour</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
