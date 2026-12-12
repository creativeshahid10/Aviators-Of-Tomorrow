import { ArrowRight, ArrowUpRight, Award, Compass, Gauge, Plane, Scale } from 'lucide-react'
import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'

const SHOWCASE_CARDS = [
  {
    title: 'Commercial Pilot License (CPL)',
    subtitle: 'All 6 DGCA Subjects • 30 Hrs Simulator • Weekly CBT Mocks',
    duration: '6–8 Months',
    href: '/programs/dgca-cpl-ground-classes',
    icon: Compass,
    iconBg: 'bg-sky-50 text-sky-800 border-sky-200',
    glow: 'from-sky-100/70 via-transparent to-transparent',
  },
  {
    title: 'Airline Transport Pilot License',
    subtitle: 'ATPL Written Theory, Flight Planning & Oral Viva Mastery',
    duration: '8 Weeks',
    href: '/programs/atpl-ground-classes',
    icon: Award,
    iconBg: 'bg-amber-50 text-amber-800 border-amber-200',
    glow: 'from-amber-100/70 via-transparent to-transparent',
  },
  {
    title: 'Airline Preparation Classes',
    subtitle: 'Psychometry, ADAPT / COMPASS / CUT-E, Group Discussion (GD) & Personal Interview (PI)',
    duration: '1–2 Months',
    href: '/airline-preparation-classes',
    icon: Scale,
    iconBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    glow: 'from-indigo-100/70 via-transparent to-transparent',
  },
  {
    title: 'Cadet Pilot Programs',
    subtitle: 'Air India, SpiceJet & FTO Cadet Selection Readiness',
    duration: '6–8 Weeks',
    href: '/programs/air-india-cadet-programme',
    icon: Plane,
    iconBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    glow: 'from-emerald-100/70 via-transparent to-transparent',
  },
  {
    title: 'Type Rating (A320 / B737)',
    subtitle: 'Jet Systems, SOPs, MCC & Simulator Check Preparation',
    duration: '4–6 Weeks',
    href: '/programs/type-rating-prep',
    icon: Gauge,
    iconBg: 'bg-rose-50 text-rose-800 border-rose-200',
    glow: 'from-rose-100/70 via-transparent to-transparent',
  },
] as const

/** PixelSquad-inspired horizontal 5-card course strip with pastel corner radial glows. */
export function CoursesShowcase() {
  return (
    <section className="bg-slate-50/70 py-14 sm:py-16">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            tone="light"
            eyebrow="OUR PROGRAMS"
            title="Courses That Shape Your Cockpit Career"
            description="Targeted DGCA concept-based coaching of subjects along with practical application of knowledge in the simulator cockpit, Airline Cadet Preparation & Radio Telephony led by Airline Captains."
          />

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/programs"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-cockpit-navy px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              <span>All Main Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#eligibility-quiz"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-bold text-cockpit-navy shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              <span>Check Your Eligibility</span>
              <ArrowRight className="h-4 w-4 text-cockpit-navy" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SHOWCASE_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-tl ${card.glow}`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${card.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors group-hover:border-cockpit-navy group-hover:bg-cockpit-navy group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-extrabold text-cockpit-navy group-hover:text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{card.subtitle}</p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Duration
                  </span>
                  <span className="text-xs font-extrabold text-cockpit-navy">{card.duration}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
