import { Plane } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants/site'

/** Clean PixelSquad-inspired monochrome airline trust strip on white canvas. */
export function AirlineMarquee() {
  return (
    <section id="results" className="scroll-mt-24 border-y border-slate-100 bg-white py-10">
      <div className="mx-auto max-w-[1480px] px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-sky-800">
          PREPARING FUTURE CAPTAINS FOR LEADING AIRLINES
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {SITE_CONFIG.airlines.map((airline) => (
            <div
              key={airline}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 text-sm font-extrabold tracking-tight text-slate-700"
            >
              <Plane className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>{airline}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
