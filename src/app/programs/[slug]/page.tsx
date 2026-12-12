import { Award, BookOpen, GraduationCap } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProgramHeroSection } from '@/components/programs/ProgramHeroSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CORE_PROGRAMS, getInstructorById } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'
import { listPrograms } from '@/lib/data/programs'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import {
  buildCourseSchema,
  buildEducationalProgramSchema,
  buildPersonSchema,
  buildVideoObjectSchema,
} from '@/lib/seo/schema'
import { formatINR } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return CORE_PROGRAMS.map((program) => ({ slug: program.slug }))
}

interface ProgramDetailProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProgramDetailProps): Promise<Metadata> {
  const { slug } = await params
  const programs = await listPrograms()
  const program = programs.find((item) => item.slug === slug)
  if (!program) return {}

  return buildRouteMetadata({
    title: program.metaTitle,
    description: program.metaDescription,
    path: program.path,
  })
}

export default async function ProgramDetailPage({ params }: ProgramDetailProps) {
  const { slug } = await params
  const programs = await listPrograms()
  const program = programs.find((item) => item.slug === slug)
  if (!program) {
    notFound()
  }

  const instructor = getInstructorById(program.leadInstructorId)
  const relatedPrograms = programs.filter((item) => item.slug !== program.slug).slice(0, 3)
  const showCplScholarship =
    program.category === 'dgca_ground' || program.slug === 'dgca-cpl-ground-classes'

  return (
    <>
      <JsonLd data={buildCourseSchema(program, instructor)} />
      <JsonLd data={buildEducationalProgramSchema(program)} />
      <JsonLd data={buildVideoObjectSchema('hero', program.path)} />
      {instructor ? <JsonLd data={buildPersonSchema(instructor)} /> : null}

      <ProgramHeroSection program={program} />

      {/* Curriculum Breakdown */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="STRUCTURED SYLLABUS"
            title={`${program.shortTitle} Modules & Subject Breakdown`}
            description="Engineered by commercial airline commanders with CBT mock drills, numerical workshops, and individual mentoring."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {program.modules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm transition-all hover:border-slate-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-bold text-sky-900">
                    {mod.code}
                  </span>
                  {mod.hours ? (
                    <span className="text-xs font-extrabold text-cockpit-navy">{mod.hours}</span>
                  ) : null}
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-cockpit-navy">{mod.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {showCplScholarship ? (
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    AOT PROGRESSIVE SCHOLARSHIP 2027 – 2028
                  </span>
                  <h2 className="mt-1 text-2xl font-black text-cockpit-navy">
                    Immediate Class XII Fee Waiver (₹2,90,000 Complete 6-Subject CPL + 30h Sim)
                  </h2>
                </div>
                <Link
                  href="/#scholarship"
                  className="inline-flex min-h-[48px] shrink-0 items-center rounded-full border border-slate-300 bg-white px-5 text-sm font-bold text-cockpit-navy transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  Full Scholarship Criteria →
                </Link>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {SITE_CONFIG.scholarship.tiers.map((tier) => (
                  <div
                    key={tier.label}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="text-xs font-bold text-slate-700">{tier.label}</p>
                    <p className="mt-2 text-xl font-black text-emerald-800">
                      {formatINR(tier.discountInr)} Off
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-cockpit-navy">
                      Net Fee: {formatINR(tier.netFeeInr)}*
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Instructor & Direct Inquiry Section */}
      <section className="bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1480px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            {instructor ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                      <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      Lead Program Commander
                    </span>
                    <h2 className="text-xl font-black text-cockpit-navy">{instructor.name}</h2>
                    <p className="text-sm font-bold text-slate-700">{instructor.role}</p>
                    <p className="text-xs font-semibold text-sky-800">
                      {instructor.credentials} • {instructor.flightHours}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">{instructor.bio}</p>
              </div>
            ) : null}

            <div className="space-y-4">
              <h3 className="text-lg font-black text-cockpit-navy">
                Related Aviation Training Tracks
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {relatedPrograms.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={rel.path}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <p className="text-xs font-bold text-sky-800">{rel.duration}</p>
                    <p className="mt-1 text-sm font-extrabold text-cockpit-navy">
                      {rel.shortTitle}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-slate-700">Explore Track →</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadInquiryForm
              defaultProgram={program.title}
              source={`program_${program.slug}`}
              title={`Enroll or Book Demo: ${program.shortTitle}`}
            />
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={program.faqs}
        title={`${program.shortTitle} — Frequently Asked Questions`}
        description="Official DGCA & airline preparation answers verified by Aviators Of Tomorrow faculty."
        tone="light"
      />
    </>
  )
}
