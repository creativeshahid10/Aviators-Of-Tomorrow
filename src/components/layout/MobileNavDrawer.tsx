'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { openDemoBookingModal } from '@/components/ui/DemoBookingModal'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { openPilotCounselorVoice } from '@/components/voice/DograhVoiceWidget'
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants/site'

interface MobileNavDrawerProps {
  open: boolean
  onClose: () => void
}

/** Accessible light-surface mobile navigation drawer matching PixelSquad mobile layout. */
export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  const [openSection, setOpenSection] = useState<'programs' | 'guides' | null>('programs')

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.nav
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-slate-200 bg-white p-5 pb-28 text-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <Image
                src="/images/aot-logo.webp"
                alt={SITE_CONFIG.name}
                width={150}
                height={48}
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  aria-expanded={openSection === 'programs'}
                  onClick={() =>
                    setOpenSection((prev) => (prev === 'programs' ? null : 'programs'))
                  }
                  className="flex min-h-[48px] w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-cockpit-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  <span>Programs (DGCA &amp; Cadets)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openSection === 'programs' ? 'rotate-180 text-sky-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {openSection === 'programs' ? (
                  <div className="space-y-4 border-t border-slate-200 bg-white px-4 py-3">
                    {NAV_LINKS.programs.map((col) => (
                      <div key={col.group}>
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
                          {col.group}
                        </p>
                        <ul className="mt-1 space-y-1">
                          {col.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="flex min-h-[48px] items-center rounded-lg px-2 text-sm font-medium text-slate-800 hover:bg-slate-100 hover:text-cockpit-navy"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  aria-expanded={openSection === 'guides'}
                  onClick={() => setOpenSection((prev) => (prev === 'guides' ? null : 'guides'))}
                  className="flex min-h-[48px] w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-cockpit-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  <span>Step-by-Step Pilot Guide</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openSection === 'guides' ? 'rotate-180 text-sky-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {openSection === 'guides' ? (
                  <ul className="space-y-1 border-t border-slate-200 bg-white px-4 py-3">
                    {NAV_LINKS.guides.map((guide) => (
                      <li key={guide.href}>
                        <Link
                          href={guide.href}
                          onClick={onClose}
                          className="flex min-h-[48px] items-center rounded-lg px-2 text-sm font-medium text-slate-800 hover:bg-slate-100 hover:text-cockpit-navy"
                        >
                          {guide.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <Link
                href="/#scholarship"
                onClick={onClose}
                className="flex min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-cockpit-navy hover:border-slate-300 hover:bg-slate-50"
              >
                2027 Scholarship Program
              </Link>

              <Link
                href="/#eligibility-quiz"
                onClick={onClose}
                className="flex min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-cockpit-navy hover:border-slate-300 hover:bg-slate-50"
              >
                60-Sec Eligibility Quiz
              </Link>

              <Link
                href="/#mock-test"
                onClick={onClose}
                className="flex min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-cockpit-navy hover:border-slate-300 hover:bg-slate-50"
              >
                Free DGCA Mock Tests
              </Link>

              <Link
                href="/gallery"
                onClick={onClose}
                className="flex min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-cockpit-navy hover:border-slate-300 hover:bg-slate-50"
              >
                Gallery
              </Link>
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  openPilotCounselorVoice()
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cockpit-navy px-4 text-sm font-bold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <span>Talk to Capt. Siya (Counselor)</span>
              </button>

              <GoldCtaButton
                type="button"
                fullWidth
                className="rounded-full"
                onClick={() => {
                  onClose()
                  openDemoBookingModal()
                }}
              >
                Book Free Demo Class
              </GoldCtaButton>
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
