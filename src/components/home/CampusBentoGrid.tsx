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
  width: number
  height: number
  alt: string
  span: 'wide' | 'narrow'
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'cadet-1',
    title: 'Commercial Pilot Readiness • Line & Apron',
    category: 'Cadet Pilots',
    tag: 'Indian Student Pilot',
    image: '/images/student-cadet-1.webp',
    width: 1016,
    height: 568,
    alt: 'Confident young Indian student pilot in crisp white uniform with aviator sunglasses and pilot cap beside commercial aircraft',
    span: 'wide',
  },
  {
    id: 'sim-1',
    title: '20-Hour Glass Cockpit Simulator Training',
    category: 'Cockpit & Sim',
    tag: 'Included in Programme',
    image: '/images/bento-simulator.webp',
    width: 1016,
    height: 568,
    alt: 'Indian student pilot wearing aviation headset inside modern glass-cockpit flight simulator facing runway',
    span: 'narrow',
  },
  {
    id: 'cadet-2',
    title: 'DGCA CPL & Ground School Micro Batches',
    category: 'Cadet Pilots',
    tag: '10 Students / Batch',
    image: '/images/student-cadet-2.webp',
    width: 1016,
    height: 568,
    alt: 'Indian male and female cadet pilots in white uniform listening attentively in modern DGCA ground school classroom',
    span: 'narrow',
  },
  {
    id: 'apron-1',
    title: 'Commercial Airline Cadet & Line Readiness',
    category: 'Fleet & Apron',
    tag: 'IndiGo / Air India / Akasa',
    image: '/images/bento-apron.webp',
    width: 1016,
    height: 568,
    alt: 'IndiGo, Air India, and Akasa Air commercial jetliners parked side by side at airport apron',
    span: 'wide',
  },
]

const FILTER_TABS: GalleryCategory[] = ['All', 'Cadet Pilots', 'Cockpit & Sim', 'Fleet & Apron']

/**
 * PixelSquad-inspired Asymmetric 2:1 / 1:2 Bento Portfolio Grid with pill filter tabs
 * showcasing real Indian cadet pilots, flight decks, and aircraft training scenes.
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

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                activeTab === 'All' && item.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-slate-950/70 px-3 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-md">
                  {item.tag}
                </span>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      {item.category}
                    </p>
                    <h3 className="text-base font-extrabold sm:text-lg">{item.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => openDemoBookingModal()}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-bold text-cockpit-navy shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
          >
            <span>Visit Dwarka Sector 7 Campus</span>
            <ArrowRight className="h-4 w-4 text-cockpit-navy" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
