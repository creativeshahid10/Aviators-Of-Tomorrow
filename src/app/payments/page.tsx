import { CreditCard, IndianRupee, Landmark, ShieldCheck, Smartphone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = buildRouteMetadata({
  title: 'Payments & Fee Schedule | Aviators Of Tomorrow',
  description:
    'Official payment methods, registration fee, installment schedule, and refund policy for DGCA CPL & Airline Preparation programs at Aviators Of Tomorrow.',
  path: '/payments',
})

const PAYMENT_METHODS = [
  {
    icon: Landmark,
    title: 'Online Bank Transfer (NEFT / RTGS / IMPS)',
    desc: 'Direct bank-to-bank transfer to Aviators of Tomorrow Pvt. Ltd. official account.',
  },
  {
    icon: CreditCard,
    title: 'Debit / Credit Card',
    desc: 'Accepted at our Dwarka Sector 7 admissions desk (applicable card processing charges borne by student).',
  },
  {
    icon: Smartphone,
    title: 'UPI (Google Pay, PhonePe, Paytm)',
    desc: 'Instant zero-fee UPI transfer with immediate official receipt.',
  },
  {
    icon: IndianRupee,
    title: 'International Wire Transfers',
    desc: 'Accepted for NRI and international pilot aspirants enrolling in Live Online or hybrid batches.',
  },
] as const

export default function PaymentsPage() {
  return (
    <section className="bg-white pb-16 pt-24 text-cockpit-navy sm:pt-28">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          tone="light"
          items={[
            { name: 'Home', path: '/' },
            { name: 'Payments', path: '/payments' },
          ]}
        />

        <header className="space-y-2 border-b border-slate-200 pb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-800">
            <ShieldCheck className="h-4 w-4 text-amber-600" aria-hidden="true" />
            OFFICIAL FEE &amp; PAYMENT GUIDELINES
          </span>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Payments &amp; Installment Schedule
          </h1>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            At {SITE_CONFIG.name}, we strive to make your journey to becoming a pilot as smooth as
            possible with flexible and convenient payment options.
          </p>
        </header>

        <div className="space-y-4">
          <h2 className="text-xl font-black text-cockpit-navy">Accepted Payment Methods</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {PAYMENT_METHODS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-cockpit-navy">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-cockpit-navy p-6 text-white shadow-xl sm:p-8">
          <h2 className="text-xl font-black text-white">Flexible Payment Schedule</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-4">
              <p className="font-extrabold text-amber-300">1. Registration Fee</p>
              <p className="mt-1">
                A fee of <strong className="text-white">₹25,000</strong> is to be paid before the
                start of the program to confirm your micro-batch seat.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-4">
              <p className="font-extrabold text-sky-300">2. Tuition Fee (2 Equal Installments)</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  <strong className="text-white">50%</strong> to be paid within 7 days from the date
                  of commencement of the course.
                </li>
                <li>
                  <strong className="text-white">Balance 50%</strong> to be paid within 15 days from
                  the date of commencement of the course.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-sm leading-relaxed text-slate-700">
          <h2 className="text-base font-extrabold text-cockpit-navy">
            Refund Policy &amp; Admissions Help
          </h2>
          <p className="mt-2">
            Please refer to our{' '}
            <Link
              href="/refund-policy"
              className="font-bold text-sky-800 underline hover:text-cockpit-navy"
            >
              Refund Policy
            </Link>{' '}
            for detailed terms on refunds and cancellations. For payment assistance, contact{' '}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-bold text-sky-800 underline hover:text-cockpit-navy"
            >
              {SITE_CONFIG.email}
            </a>{' '}
            or call {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  )
}
