import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { HOMEPAGE_FAQS } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { buildOrganizationSchema } from '@/lib/seo/schema'

export const metadata = buildRouteMetadata({
  title: 'Contact Dwarka Center & Helpline | Aviators Of Tomorrow',
  description:
    'Visit Aviators Of Tomorrow at D-406, Ramphal Chowk, Sector 7 Dwarka, New Delhi 110077 or call +91 93106 70588 for DGCA & Cadet Pilot admissions.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />

      <section className="relative overflow-x-hidden border-b border-slate-200/80 bg-white pb-12 pt-20 text-cockpit-navy sm:pb-16 md:pt-24 lg:pt-[108px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(14,165,233,0.09),rgba(245,158,11,0.05)_42%,transparent_72%)]"
        />
        <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="light"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                DWARKA SECTOR 7 CAMPUS &amp; PAN-INDIA DESK
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Connect With Our Pilot Admissions Team
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-700">
                Book an offline visit at our Dwarka Sector 7 ground school or attend a Pan-India
                live interactive demo class. Get transparent guidance on all 6 DGCA subjects, 30 hrs
                simulator training, and Class XII scholarship waivers.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm">
                  <MapPin className="h-5 w-5 text-sky-700" aria-hidden="true" />
                  <h2 className="mt-3 text-sm font-extrabold text-cockpit-navy">Delhi Flagship Campus</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {SITE_CONFIG.address}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm">
                  <Clock className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <h2 className="mt-3 text-sm font-extrabold text-cockpit-navy">Counseling Hours</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    Monday to Sunday • 9:00 AM – 8:00 PM IST (New batches start {SITE_CONFIG.nextBatchRule})
                  </p>
                </div>

                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm transition-colors hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <Phone className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <h2 className="mt-3 text-sm font-extrabold text-cockpit-navy">Admissions Helpline</h2>
                  <p className="mt-1 text-sm font-bold text-amber-700">{SITE_CONFIG.phoneDisplay}</p>
                  <p className="mt-0.5 text-xs text-slate-700">{SITE_CONFIG.secondaryPhoneDisplay}</p>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm transition-colors hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <Mail className="h-5 w-5 text-sky-700" aria-hidden="true" />
                  <h2 className="mt-3 text-sm font-extrabold text-cockpit-navy">Official Email</h2>
                  <p className="mt-1 text-sm font-bold text-cockpit-navy">{SITE_CONFIG.email}</p>
                  <p className="mt-0.5 text-xs text-slate-700">{SITE_CONFIG.supportEmail}</p>
                </a>
              </div>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/90 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-700">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Campus Location Map
                    </span>
                    <h2 className="mt-1 text-lg font-extrabold text-cockpit-navy">
                      {SITE_CONFIG.name} — Dwarka Center
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      {SITE_CONFIG.address}
                    </p>
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Aviators+Of+Tomorrow+D-406+Ramphal+Chowk+Sector+7+Dwarka+New+Delhi+110077"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-sm transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative h-[360px] w-full bg-slate-100 sm:h-[420px]">
                  <iframe
                    title="Aviators Of Tomorrow Campus Location Map"
                    src="https://maps.google.com/maps?q=Aviators%20Of%20Tomorrow%2C%20D-406%2C%20Ramphal%20Chowk%2C%20Sector%207%20Dwarka%2C%20New%20Delhi%20110077&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3 text-xs text-slate-700">
                  <span className="font-semibold text-cockpit-navy">
                    Landmark: Ramphal Chowk, Sector 7 Dwarka (Near Palam &amp; Dwarka Sec-9 Metro)
                  </span>
                  <span className="font-medium text-slate-600">Open Mon–Sun • 9 AM – 8 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={HOMEPAGE_FAQS}
        title="Admissions & Eligibility FAQs"
      />
    </>
  )
}
