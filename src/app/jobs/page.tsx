import { Briefcase, Mail, Phone, Plane, Users } from 'lucide-react'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = buildRouteMetadata({
  title: 'Careers & Jobs | Aviators Of Tomorrow',
  description:
    'Join Aviators Of Tomorrow in Dwarka, New Delhi as a DGCA Ground Instructor, Flight Instructor, Aviation Operations Specialist, or Admissions Counselor.',
  path: '/jobs',
})

const ROLES = [
  {
    icon: Plane,
    title: 'DGCA Ground & Simulator Instructors',
    desc: 'Commercial Airline Captains, ATPL holders, and Subject Matter Experts in Navigation, Meteorology, Air Regulations, Technical & RTR(A).',
  },
  {
    icon: Users,
    title: 'Student Counselors & Operations',
    desc: 'Admissions counselors, batch coordinators, and aviation operations specialists dedicated to student success.',
  },
] as const

export default function JobsPage() {
  return (
    <section className="bg-white pb-16 pt-24 text-cockpit-navy sm:pt-28">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          tone="light"
          items={[
            { name: 'Home', path: '/' },
            { name: 'Jobs & Careers', path: '/jobs' },
          ]}
        />

        <header className="space-y-3 border-b border-slate-200 pb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-800">
            <Briefcase className="h-4 w-4 text-amber-600" aria-hidden="true" />
            CAREERS AT AVIATORS OF TOMORROW
          </span>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Passionate about Aviation? So Are We.
          </h1>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            At {SITE_CONFIG.name}, we’re building a passionate and skilled team to shape the future
            of aviation training in India. Whether you’re a ground instructor, flight instructor,
            operations expert, or administrative professional — your journey with AOT begins here.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2">
          {ROLES.map((role) => {
            const Icon = role.icon
            return (
              <div
                key={role.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-extrabold text-cockpit-navy">{role.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{role.desc}</p>
              </div>
            )
          })}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-cockpit-navy p-6 text-white shadow-xl sm:p-8">
          <h2 className="text-xl font-black">Apply Now — Send Your Resume</h2>
          <p className="mt-2 text-sm text-slate-200">
            We’re always looking for talented and dedicated aviation professionals.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Career%20Application%20-%20Aviators%20Of%20Tomorrow`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-amber-400 px-6 text-sm font-extrabold text-cockpit-navy transition-colors hover:bg-amber-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Resume: {SITE_CONFIG.email}
            </a>
            <a
              href={`tel:${SITE_CONFIG.phoneE164}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-600 bg-slate-900/80 px-6 text-sm font-bold text-white transition-colors hover:border-sky-400"
            >
              <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
