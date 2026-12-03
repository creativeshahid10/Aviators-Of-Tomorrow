import { CheckCircle2, Plane } from 'lucide-react'
import Image from 'next/image'
import { JsonLd } from '@/components/seo/JsonLd'
import { FACULTY_PROFILES } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildPersonSchema } from '@/lib/seo/schema'

const BADGE_PILLS = [
  '30+ Yrs Airline Experience',
  '100,000+ Consolidated Flight Hours',
  '10 Students Per Batch',
]

const ACHIEVEMENTS = [
  '98%+ DGCA Ground Track Record',
  '20 Hours Simulator Training Included',
  '100% Flight Scholarship Pathway (Written Deed)',
  '100% Airline Placement & Career Assistance*',
]

/**
 * PixelSquad-style 3-column dark Credibility Bento showcasing AOT Commanders,
 * airline partnerships, and Person JSON-LD schema.
 */
export function MentorCredibilityBento() {
  const leadInstructor = FACULTY_PROFILES[0]

  return (
    <section id="mentors" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <JsonLd data={buildPersonSchema(leadInstructor)} />
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="cockpit-grid-pattern overflow-hidden rounded-[24px] border border-slate-700/60 bg-cockpit-navy p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Portrait */}
            <div className="lg:col-span-3">
              <div className="relative mx-auto aspect-[4/5] max-w-[260px] overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900 shadow-xl">
                <Image
                  src="/images/mentor-captain.webp"
                  alt="Senior Indian Commercial Airline Captain Mentor at Aviators Of Tomorrow"
                  width={600}
                  height={750}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Center Bio & Credentials */}
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-widest text-sky-300">
                CHIEF GROUND INSTRUCTORS &amp; AIRLINE CAPTAINS
              </p>
              <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                {leadInstructor.name}
              </h2>
              <p className="text-sm font-extrabold text-amber-300">
                {SITE_CONFIG.stats.experience} Airline Experience •{' '}
                {SITE_CONFIG.stats.flightHours} Team Consolidated
              </p>
              <p className="text-sm leading-relaxed text-slate-200">{leadInstructor.bio}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                {BADGE_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-slate-600 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-100"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Airlines Grid & Track Record */}
            <div className="space-y-5 border-t border-slate-700/60 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-300">
                  ALUMNI &amp; CADET TARGET AIRLINES
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {SITE_CONFIG.airlines.map((airline) => (
                    <div
                      key={airline}
                      className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900/80 px-2 text-center text-[11px] font-bold text-slate-100"
                    >
                      <Plane className="h-3 w-3 shrink-0 text-sky-300" aria-hidden="true" />
                      <span className="truncate">{airline}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-slate-700/60 pt-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Our Track Record
                </p>
                <ul className="space-y-2 text-xs font-medium text-slate-100">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
