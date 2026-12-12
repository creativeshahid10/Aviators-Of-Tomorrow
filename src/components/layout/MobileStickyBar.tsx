'use client'

import { CalendarCheck2, PhoneCall } from 'lucide-react'
import { openDemoBookingModal } from '@/components/ui/DemoBookingModal'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildWhatsAppLink } from '@/lib/utils'

/** Sticky thumb-friendly mobile bottom bar matching PixelSquad mobile conversion bar. */
export function MobileStickyBar() {
  const whatsappUrl = buildWhatsAppLink(
    SITE_CONFIG.phoneE164,
    'Hi Aviators Of Tomorrow, I want details about DGCA Ground Classes & the 2027 Scholarship.'
  )

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_25px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${SITE_CONFIG.phoneE164}`}
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-2 text-xs font-bold text-cockpit-navy transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
        >
          <PhoneCall className="h-4 w-4 text-cockpit-navy" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-emerald-600/30 bg-emerald-50 px-2 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => openDemoBookingModal()}
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 px-2 text-xs font-extrabold text-slate-950 shadow-md shadow-amber-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
        >
          <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
          <span>Free Demo</span>
        </button>
      </div>
    </div>
  )
}
