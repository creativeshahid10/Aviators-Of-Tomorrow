import { Award, CheckCircle2, Plane } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CORE_PROGRAMS, FACULTY_PROFILES } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { buildPersonSchema } from '@/lib/seo/schema'

export const metadata = buildRouteMetadata({
  title: 'Faculty & Airline Captain Mentors | Aviators Of Tomorrow',
  description:
    'Meet the Airline Captains & DGCA ground instructors mentoring 10-student micro batches at Aviators Of Tomorrow with 30+ yrs experience.',
  path: '/faculty-and-mentors',
})

export default function FacultyAndMentorsPage() {
  return (
    <>
      {FACULTY_PROFILES.map((instructor) => (
        <JsonLd key={instructor.id} data={buildPersonSchema(instructor)} />
      ))}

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
              { name: 'Faculty & Mentors', path: '/faculty-and-mentors' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <Award className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                {SITE_CONFIG.stats.experience} EXPERIENCE • {SITE_CONFIG.stats.flightHours} FLIGHT TIME
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                Learn Directly From Active &amp; Senior Commercial Airline Captains
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Every subject at Aviators Of Tomorrow is taught through operational airline cockpit
                clarity—combining exam-focused DGCA syllabus mastery with real line-flying insight,
                hosted in 10-student batches with {SITE_CONFIG.stats.passRate} first-attempt results.
              </p>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="faculty_mentors_page"
                title="Request Captain Mentoring Demo"
                subtitle="Sit in a live classroom or online session with our Senior Ground Commanders."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="SENIOR INSTRUCTIONAL COMMAND"
            title="Subject-Matter Experts & Flight Mentors"
            description="Verified instructors guiding Navigation, Aviation Meteorology, Air Regulations, Technical Papers, WPC RTR(A) & Airline Cadet interviews."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {FACULTY_PROFILES.map((instructor) => (
              <article
                key={instructor.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8"
              >
                <div className="space-y-5">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-400">
                      <Image
                        src="/images/mentor-captain.webp"
                        alt={instructor.name}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-sky-900">
                        {instructor.airlineExperience}
                      </p>
                      <h2 className="text-2xl font-black text-cockpit-navy">{instructor.name}</h2>
                      <p className="text-sm font-bold text-slate-800">{instructor.role}</p>
                      <p className="text-xs font-bold text-emerald-800">
                        {instructor.credentials} • {instructor.flightHours}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
                    {instructor.bio}
                  </p>

                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Core Teaching Specialties
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {instructor.specialties.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-cockpit-navy"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-800" aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-black text-cockpit-navy">Programs Taught by Our Faculty</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_PROGRAMS.slice(0, 8).map((prog) => (
                <Link
                  key={prog.slug}
                  href={prog.path}
                  className="flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-cockpit-navy transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  <Plane className="h-4 w-4 shrink-0 text-sky-900" aria-hidden="true" />
                  <span>{prog.shortTitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
