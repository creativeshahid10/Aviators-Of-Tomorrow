'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  ChevronDown,
  Clock,
  Cloud,
  Compass,
  GraduationCap,
  IndianRupee,
  Menu,
  Plane,
  Radio,
  Scale,
  Sparkles,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer'
import { openDemoBookingModal } from '@/components/ui/DemoBookingModal'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { MEGA_MENU_CARDS, NAV_LINKS, SITE_CONFIG } from '@/lib/constants/site'

type OpenMenu = 'programs' | 'guides' | null

const BADGE_STYLES: Record<(typeof MEGA_MENU_CARDS)[number]['badgeTone'], string> = {
  sky: 'bg-sky-50 text-sky-800 border-sky-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  indigo: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  rose: 'bg-rose-50 text-rose-800 border-rose-200',
}

const GUIDE_MEGA_CARDS: {
  title: string
  href: string
  badge: string
  badgeTone: 'sky' | 'amber' | 'emerald' | 'indigo' | 'rose'
  meta: string
  image: string
  alt: string
}[] = [
  {
    title: 'How to Become a Pilot in India',
    href: '/pilot-guide/how-to-become-a-pilot-in-india',
    badge: 'Roadmap',
    badgeTone: 'sky',
    meta: '12th to CPL',
    image: '/images/bento-cockpit.webp',
    alt: 'Commercial cockpit view for aspiring pilots in India',
  },
  {
    title: 'DGCA Class 1 Initial Medical',
    href: '/pilot-guide/dgca-class-1-medical',
    badge: 'Medicals',
    badgeTone: 'emerald',
    meta: 'AFCME & IAM',
    image: '/images/bento-simulator.webp',
    alt: 'Student pilot undergoing flight medical and simulator readiness',
  },
  {
    title: 'DGCA Class 2 Medicals',
    href: '/pilot-guide/dgca-class-2-medical',
    badge: 'Medicals',
    badgeTone: 'sky',
    meta: 'eGCA & Doctors',
    image: '/images/bento-fleet.webp',
    alt: 'DGCA Class 2 Medical examination and eGCA registration guide',
  },
  {
    title: 'DGCA Computer Number Guide',
    href: '/pilot-guide/dgca-computer-number',
    badge: 'Exam',
    badgeTone: 'amber',
    meta: 'Document Checklist',
    image: '/images/mega-dgca-cpl.webp',
    alt: 'DGCA Pariksha Computer Number documentation and navigation prep',
  },
  {
    title: 'Pilot Cost: India vs Abroad',
    href: '/pilot-guide/pilot-training-cost-india-vs-abroad',
    badge: 'Budget',
    badgeTone: 'indigo',
    meta: 'ROI Breakdown',
    image: '/images/mega-indigo-cadet.webp',
    alt: 'Trainer aircraft fleet comparing India vs abroad CPL training cost',
  },
]

const GUIDE_QUICK_LINKS = [
  {
    label: 'Conventional CPL vs Cadet',
    href: '/pilot-guide/conventional-cpl-vs-cadet-program',
    icon: Scale,
    tone: 'text-rose-700',
  },
  {
    label: 'NIOS 12th Maths & Physics',
    href: '/pilot-guide/nios-pilot-eligibility',
    icon: BookOpen,
    tone: 'text-sky-700',
  },
  {
    label: 'Pilot Salary in India 2027',
    href: '/pilot-guide/pilot-salary-in-india-2027',
    icon: IndianRupee,
    tone: 'text-amber-600',
  },
  {
    label: '60-Sec Eligibility Quiz',
    href: '/#eligibility-quiz',
    icon: Sparkles,
    tone: 'text-indigo-700',
  },
]

const SUBJECT_ICONS: Record<string, { icon: typeof Compass; tone: string; shortLabel: string }> = {
  '/programs/dgca-air-navigation': { icon: Compass, tone: 'text-amber-600', shortLabel: 'Navigation' },
  '/programs/dgca-aviation-meteorology': { icon: Cloud, tone: 'text-emerald-700', shortLabel: 'Meteorology' },
  '/programs/dgca-air-regulations': { icon: Scale, tone: 'text-sky-700', shortLabel: 'Regulations' },
  '/programs/dgca-technical-general': { icon: Plane, tone: 'text-indigo-700', shortLabel: 'Tech General' },
  '/programs/rtr-aero-classes': { icon: Radio, tone: 'text-rose-700', shortLabel: 'RTR(A)' },
}

/**
 * Scroll-aware navbar paired beneath TopUtilityBar:
 * transparent on first screen over both light/dark heroes,
 * docking smoothly at top-0 with frosted glass on scroll.
 */
export function Header() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [topBarVisible, setTopBarVisible] = useState(true)
  const navRef = useRef<HTMLElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  function openHoverMenu(menu: Exclude<OpenMenu, null>) {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setOpenMenu(menu)
  }

  function scheduleCloseMenu() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null)
    }, 120)
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    const onTopBarChange = (event: Event) => {
      const custom = event as CustomEvent<{ visible?: boolean }>
      if (typeof custom.detail?.visible === 'boolean') {
        setTopBarVisible(custom.detail.visible)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('aot:topbar-visibility', onTopBarChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('aot:topbar-visibility', onTopBarChange)
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current)
      }
    }
  }, [pathname])

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
      }
    }

    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const showGlass = scrolled || openMenu !== null
  const isDarkHeroTop = false
  const navItemClass = isDarkHeroTop
    ? 'inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-1 rounded-full px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40'
    : 'inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-1 rounded-full px-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 hover:text-cockpit-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60'

  const individualSubjects = NAV_LINKS.programs[0].items.slice(1)

  return (
    <>
      <AnimatePresence>
        {openMenu ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            aria-hidden="true"
            onClick={() => setOpenMenu(null)}
            className="fixed inset-0 z-[39] bg-slate-950/40 backdrop-blur-md"
          />
        ) : null}
      </AnimatePresence>

      <header
        ref={navRef}
        className={`fixed inset-x-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || !topBarVisible ? 'top-0' : 'top-0 md:top-11'
        } ${
          showGlass
            ? 'border-b border-slate-200/75 bg-white/75 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[48px] shrink-0 items-center rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
          >
            <Image
              src="/images/aot-logo.webp"
              alt={`${SITE_CONFIG.name} — Excellence in Aviation`}
              width={168}
              height={54}
              priority
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => openHoverMenu('programs')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'programs'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'programs' ? null : 'programs'))
                }
                className={navItemClass}
              >
                <span>Programs</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMenu === 'programs'
                      ? 'rotate-180 text-sky-700'
                      : isDarkHeroTop
                        ? 'text-sky-300'
                        : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === 'programs' ? (
                <div aria-hidden="true" className="absolute -inset-x-6 top-full h-8" />
              ) : null}
            </div>

            <div
              className="relative"
              onMouseEnter={() => openHoverMenu('guides')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'guides'}
                aria-haspopup="true"
                onClick={() => setOpenMenu((prev) => (prev === 'guides' ? null : 'guides'))}
                className={navItemClass}
              >
                <span>Pilot Guide</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMenu === 'guides'
                      ? 'rotate-180 text-sky-700'
                      : isDarkHeroTop
                        ? 'text-sky-300'
                        : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === 'guides' ? (
                <div aria-hidden="true" className="absolute -inset-x-6 top-full h-8" />
              ) : null}
            </div>

            <Link href="/#scholarship" className={navItemClass}>
              Scholarship
            </Link>

            <Link href="/#eligibility-quiz" className={navItemClass}>
              Eligibility Quiz
            </Link>

            <Link href="/#mock-test" className={navItemClass}>
              Mock Tests
            </Link>

            <Link href="/#reviews" className={navItemClass}>
              Reviews
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:block">
              <GoldCtaButton
                type="button"
                onClick={() => openDemoBookingModal()}
                size="md"
                className="rounded-full px-6"
              >
                <span>Book Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </GoldCtaButton>
            </div>

            <button
              type="button"
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className={`inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 lg:hidden ${
                isDarkHeroTop
                  ? 'border-white/25 bg-white/10 text-white hover:border-white/50'
                  : 'border-slate-200 bg-white/90 text-slate-900 hover:border-slate-300'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full-Width Centered Visual Mega-Menu */}
        <AnimatePresence>
          {openMenu === 'programs' ? (
            <div
              onMouseEnter={() => openHoverMenu('programs')}
              onMouseLeave={scheduleCloseMenu}
              className="absolute inset-x-0 top-full z-50 flex justify-center px-4 pt-2 sm:px-6 lg:px-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16 }}
                className="w-full max-w-[1380px] rounded-3xl border border-white bg-white/40 p-3.5 shadow-2xl backdrop-blur-xl"
              >
                <div className="grid grid-cols-5 gap-3">
                  {MEGA_MENU_CARDS.map((card) => (
                    <Link
                      key={card.href}
                      href={card.href}
                      onClick={() => setOpenMenu(null)}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                    >
                      <div>
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
                          <Image
                            src={card.image}
                            alt={card.alt}
                            width={640}
                            height={360}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            className={`absolute left-2 top-2 rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${BADGE_STYLES[card.badgeTone]}`}
                          >
                            {card.badge}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-extrabold leading-snug text-cockpit-navy group-hover:text-sky-800">
                          {card.title}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                          <Clock className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                          <span>{card.duration}</span>
                        </span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors group-hover:border-cockpit-navy group-hover:bg-cockpit-navy group-hover:text-white">
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 xl:flex-nowrap">
                  <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto">
                    <span className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                      Subjects:
                    </span>
                    {individualSubjects.map((subj) => {
                      const entry = SUBJECT_ICONS[subj.href]
                      const Icon = entry?.icon ?? Compass
                      const iconTone = entry?.tone ?? 'text-sky-700'
                      const label = entry?.shortLabel ?? subj.label
                      return (
                        <Link
                          key={subj.href}
                          href={subj.href}
                          onClick={() => setOpenMenu(null)}
                          className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-800 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-cockpit-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                        >
                          <Icon className={`h-3.5 w-3.5 shrink-0 ${iconTone}`} aria-hidden="true" />
                          <span>{label}</span>
                        </Link>
                      )
                    })}
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <div className="flex items-center gap-2 whitespace-nowrap text-xs font-bold text-cockpit-navy">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarCheck2
                          className="h-4 w-4 shrink-0 text-amber-600"
                          aria-hidden="true"
                        />
                        <span>Next Batch: {SITE_CONFIG.nextBatchRule}</span>
                      </span>
                      <Link
                        href="/#scholarship"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1 text-emerald-800 transition-colors hover:text-emerald-900"
                      >
                        <GraduationCap
                          className="h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>Scholarship</span>
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null)
                        openDemoBookingModal()
                      }}
                      className="inline-flex min-h-[34px] shrink-0 items-center whitespace-nowrap rounded-full bg-cockpit-navy px-3.5 text-xs font-bold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                    >
                      Reserve Seat
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : null}

          {openMenu === 'guides' ? (
            <div
              onMouseEnter={() => openHoverMenu('guides')}
              onMouseLeave={scheduleCloseMenu}
              className="absolute inset-x-0 top-full z-50 flex justify-center px-4 pt-2 sm:px-6 lg:px-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16 }}
                className="w-full max-w-[1380px] rounded-3xl border border-white bg-white/40 p-3.5 shadow-2xl backdrop-blur-xl"
              >
                <div className="grid grid-cols-5 gap-3">
                  {GUIDE_MEGA_CARDS.map((card) => (
                    <Link
                      key={card.href}
                      href={card.href}
                      onClick={() => setOpenMenu(null)}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                    >
                      <div>
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
                          <Image
                            src={card.image}
                            alt={card.alt}
                            width={640}
                            height={360}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            className={`absolute left-2 top-2 rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${BADGE_STYLES[card.badgeTone]}`}
                          >
                            {card.badge}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-extrabold leading-snug text-cockpit-navy group-hover:text-sky-800">
                          {card.title}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                          <Compass className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                          <span>{card.meta}</span>
                        </span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors group-hover:border-cockpit-navy group-hover:bg-cockpit-navy group-hover:text-white">
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      More Guides:
                    </span>
                    {GUIDE_QUICK_LINKS.map((guide) => {
                      const Icon = guide.icon
                      return (
                        <Link
                          key={guide.href}
                          href={guide.href}
                          onClick={() => setOpenMenu(null)}
                          className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-cockpit-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                        >
                          <Icon className={`h-3.5 w-3.5 shrink-0 ${guide.tone}`} aria-hidden="true" />
                          <span>{guide.label}</span>
                        </Link>
                      )
                    })}
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href="/pilot-guide"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-cockpit-navy px-4 text-xs font-bold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                    >
                      <span>All 11 Guides &amp; Academy Info</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>

        <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>
    </>
  )
}
