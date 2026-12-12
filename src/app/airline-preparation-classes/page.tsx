import {
  Award,
  BookOpen,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Gauge,
  GraduationCap,
  Layers,
  Mic,
  Plane,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ProgramHeroSection } from '@/components/programs/ProgramHeroSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { getInstructorById } from '@/data/catalog'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import {
  buildCourseSchema,
  buildEducationalProgramSchema,
  buildPersonSchema,
  buildVideoObjectSchema,
} from '@/lib/seo/schema'
import type { AviationProgram, FaqEntry } from '@/types/aviation'

const AIRLINE_PREP_PROGRAM: AviationProgram = {
  slug: 'airline-preparation-classes',
  path: '/airline-preparation-classes',
  category: 'airline_cadet',
  title: 'Airline Preparation Classes',
  shortTitle: 'Airline Prep',
  metaTitle: 'Best Airline Preparation Classes in India | Aviators Of Tomorrow',
  metaDescription:
    'Advanced Airline Preparation Classes for CPL & Frozen ATPL holders: written & technical prep, simulator profile training, ADAPT/COMPASS/CASS/EPST aptitude, HR panel interviews & CRM.',
  tagline:
    'An advanced readiness program bridging flight training and airline selection — aligned with DGCA standards and real airline assessment boards.',
  directAnswer:
    'The Airline Preparation Classes at Aviators of Tomorrow prepare CPL holders and final-stage pilot candidates across all airline selection stages: written technical exams, simulator flight profiling, COMPASS / ADAPT / CASS / EPST aptitude & psychometric tests, HR & panel interviews, and Group Discussion / CRM.',
  duration: '1–2 Months (Fast-Track Available)',
  mode: 'Small Batches • Dwarka Delhi & Live Online',
  nextBatch: '1st of Every Month',
  examTarget: 'Airline Cadet, Junior First Officer & Type Rating Assessments',
  passingMark: 'Airline Selection Board Benchmark',
  highlights: [
    'Airline Written & Technical Prep + MCQ & Oral Mock Boards',
    'COMPASS, ADAPT, CASS & EPST Psychometric Simulations',
    'Simulator Flight Profile, HR Panel & CRM Group Discussions',
  ],
  modules: [
    {
      code: 'APC-01',
      title: 'Airline Written & Technical Preparation',
      topics: [
        'Aircraft systems, performance calculations & airline-style flight operations',
        'Meteorology, Navigation & Air Law revision with an airline-oriented approach',
        'Airline-style technical interviews, oral questioning & MCQ written tests',
      ],
    },
    {
      code: 'APC-02',
      title: 'Simulator & Flight Profile Training',
      topics: [
        'Jet orientation fundamentals & multi-crew coordination concepts',
        'Handling abnormal and emergency scenarios assessed by airlines',
        'Airline-style simulator profiles for scan techniques, workload & CRM',
      ],
    },
    {
      code: 'APC-03',
      title: 'Aptitude & Psychometric Test Preparation',
      topics: [
        'Structured training for COMPASS, ADAPT, CASS & EPST platforms',
        'Numerical reasoning, hand-eye coordination, multitasking & spatial awareness',
        'Regular timed mock tests with detailed feedback & performance tracking',
      ],
    },
    {
      code: 'APC-04',
      title: 'HR & Panel Interview Training',
      topics: [
        'One-on-one HR interviews & airline selection panel simulations',
        'Effective communication techniques & professional cockpit etiquette',
        'Scenario-based, behavioural & situational questioning under pressure',
      ],
    },
    {
      code: 'APC-05',
      title: 'Group Discussion & CRM Skills',
      topics: [
        'Crew Resource Management (CRM) fundamentals & airline cockpit culture',
        'Teamwork, leadership & structured decision-making exercises',
        'Multi-crew communication & situational awareness during group tasks',
      ],
    },
  ],
  faqs: [
    {
      question: 'Who is eligible for the Airline Preparation Classes at Aviators Of Tomorrow?',
      answer:
        'Valid CPL or Frozen ATPL holders, candidates in the final phase of CPL training, and aspirants with a strong foundation in Air Regulations, Meteorology, Navigation, and confident verbal & professional English communication.',
    },
    {
      question: 'What is the duration and batch size of Airline Preparation Classes?',
      answer:
        'The program runs for 1 to 2 months, with a fast-track option available for candidates on tight airline assessment timelines. Classes are conducted in small batches for focused attention and personalised mentoring.',
    },
    {
      question: 'Which aptitude and psychometric platforms are covered?',
      answer:
        'We provide structured preparation and timed mock simulations for COMPASS, ADAPT, CASS, and EPST modules — covering numerical reasoning, multitasking, hand-eye coordination, and spatial awareness.',
    },
    {
      question: 'What career opportunities open up after completing this program?',
      answer:
        'Graduates are prepared to confidently apply for Airline Cadet Pilot Programs, Junior First Officer positions with domestic and international airlines, and airline simulator assessments or Type Rating programs.',
    },
  ],
  leadInstructorId: 'capt-senior-commander',
}

const MODULE_META = [
  {
    code: 'MODULE 01',
    title: 'Airline Written & Technical Preparation',
    icon: FileText,
    badgeStyle: 'bg-sky-50 text-sky-800 border-sky-200',
    intro:
      'Strengthen the theoretical foundation required for airline interviews and written assessments with clarity, accuracy, and confidence under pressure.',
    points: [
      'Aircraft systems, performance calculations and airline-style flight operations',
      'Core subjects — Meteorology, Navigation and Air Law — with an airline-oriented approach',
      'Exposure to airline-style technical interviews, oral questioning techniques and MCQ-based written tests',
    ],
  },
  {
    code: 'MODULE 02',
    title: 'Simulator & Flight Profile Training',
    icon: Plane,
    badgeStyle: 'bg-amber-50 text-amber-800 border-amber-200',
    intro:
      'Focused simulator orientation and assessment-style profile training to build proper scan techniques, workload management, and crew coordination.',
    points: [
      'Jet orientation fundamentals and introduction to multi-crew coordination concepts',
      'Handling of abnormal and emergency scenarios commonly assessed by airlines',
      'Practice on airline-style simulator profiles to build familiarity, confidence and consistency',
    ],
  },
  {
    code: 'MODULE 03',
    title: 'Aptitude & Psychometric Test Preparation',
    icon: BrainCircuit,
    badgeStyle: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    intro:
      'Learn not just how to attempt modern airline cognitive assessments, but how to manage time, stress, and accuracy under real test conditions.',
    points: [
      'Structured training for COMPASS, ADAPT, CASS and EPST modules',
      'Numerical reasoning, hand-eye coordination, multitasking and spatial awareness exercises',
      'Regular mock tests with detailed feedback and performance improvement tracking',
    ],
  },
  {
    code: 'MODULE 04',
    title: 'HR & Panel Interview Training',
    icon: Mic,
    badgeStyle: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    intro:
      'Airlines evaluate personality, communication skills, and professional behaviour just as closely as technical depth.',
    points: [
      'One-on-one HR interviews and airline panel interviews',
      'Effective communication techniques and professional etiquette',
      'Handling scenario-based, behavioural, and situational questions with clarity and confidence',
    ],
  },
  {
    code: 'MODULE 05',
    title: 'Group Discussion & CRM Skills',
    icon: Users,
    badgeStyle: 'bg-rose-50 text-rose-800 border-rose-200',
    intro:
      'Demonstrate professionalism, collaboration, and situational awareness during decisive airline group assessments.',
    points: [
      'CRM fundamentals and airline cockpit culture',
      'Teamwork, leadership and decision-making exercises',
      'Communication techniques used in multi-crew environments',
    ],
  },
] as const

const ELIGIBILITY_ITEMS = [
  {
    icon: GraduationCap,
    title: 'Valid CPL / Frozen ATPL',
    desc: 'Valid CPL or Frozen ATPL holders, or candidates in the final phase of CPL training.',
  },
  {
    icon: BookOpen,
    title: 'Strong DGCA Core Theory',
    desc: 'Individuals with a strong theoretical background in Air Regulations, Meteorology and Navigation.',
  },
  {
    icon: UserCheck,
    title: 'Professional Communication',
    desc: 'Candidates with proficiency in English communication, both verbal and professional.',
  },
] as const

const WHY_CHOOSE_ITEMS = [
  {
    icon: Award,
    title: 'Active Airline Captain Mentors',
    desc: 'Industry-experienced instructors and active airline captains guiding every session.',
  },
  {
    icon: Gauge,
    title: 'Real-World Mock Boards & Sim',
    desc: 'Real-world airline mock interviews and simulator-based assessments.',
  },
  {
    icon: Target,
    title: 'Airline-Specific Customisation',
    desc: 'Customised training aligned with specific airline selection processes.',
  },
  {
    icon: ShieldCheck,
    title: 'Proven Selection Track Record',
    desc: 'A proven record of candidates successfully clearing airline assessments.',
  },
] as const

const CAREER_PATHWAYS = [
  {
    icon: Compass,
    title: 'Airline Cadet Pilot Programs',
    desc: 'IndiGo, Air India & partner FTO cadet selection rounds.',
  },
  {
    icon: Briefcase,
    title: 'First Officer Positions',
    desc: 'Domestic and international commercial airline recruitment drives.',
  },
  {
    icon: Layers,
    title: 'Simulator & Type Rating Prep',
    desc: 'Airline simulator assessments and jet Type Rating readiness.',
  },
] as const

const COMBINED_FAQS: FaqEntry[] = AIRLINE_PREP_PROGRAM.faqs

export const metadata: Metadata = buildRouteMetadata({
  title: AIRLINE_PREP_PROGRAM.metaTitle,
  description: AIRLINE_PREP_PROGRAM.metaDescription,
  path: AIRLINE_PREP_PROGRAM.path,
})

export default function AirlinePreparationClassesPage() {
  const instructor = getInstructorById(AIRLINE_PREP_PROGRAM.leadInstructorId)

  return (
    <>
      <JsonLd data={buildCourseSchema(AIRLINE_PREP_PROGRAM, instructor)} />
      <JsonLd data={buildEducationalProgramSchema(AIRLINE_PREP_PROGRAM)} />
      <JsonLd data={buildVideoObjectSchema('hero', AIRLINE_PREP_PROGRAM.path)} />
      {instructor ? <JsonLd data={buildPersonSchema(instructor)} /> : null}

      <ProgramHeroSection program={AIRLINE_PREP_PROGRAM} />

      {/* About the Program + Direct Answer Overview (merged Pilot Guide style) */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="ABOUT THE PROGRAM"
            title="Bridging Flight Training to Airline Cockpit Selection"
            description="Structured to close the exact gap between completing your Commercial Pilot Licence (CPL) and clearing rigorous airline selection boards under DGCA standards."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-800">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-black text-cockpit-navy">
                  Why Airline Readiness Goes Beyond Flying Hours
                </h2>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                <p>
                  Airline selection processes today go far beyond flying skills alone. Airlines
                  assess a candidate’s technical knowledge, simulator handling, aptitude
                  performance, communication ability, decision-making skills, and overall
                  professional attitude.
                </p>
                <p>
                  Our Airline Preparation Classes focus specifically on these airline-driven
                  requirements while strengthening DGCA-compliant theoretical knowledge and
                  regulatory understanding — preparing you for written exams, simulator profiling,
                  aptitude testing, HR interviews, and panel discussions.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-cockpit-navy p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                      COURSE DURATION &amp; FORMAT
                    </p>
                    <h3 className="text-xl font-black text-white">1 to 2 Months</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  Conducted over <strong className="text-white">1 to 2 months</strong>, with a{' '}
                  <strong className="text-amber-300">fast-track option available</strong> for
                  candidates working with limited timelines. Classes are held in{' '}
                  <strong className="text-white">small batches</strong> to ensure focused
                  attention, interactive learning, and personalised mentoring.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-700/70 pt-4 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-slate-100">
                  <CheckCircle2 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  Fast-Track Available
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-slate-100">
                  <Users className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Small Focused Batches
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Learn — 5 Modules with Icons */}
      <section className="bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="WHAT YOU WILL LEARN"
            title="5 Core Airline Assessment Modules"
            description="Combine technical revision, practical simulator exposure, and professional development through a structured, mentor-guided approach reflecting actual airline standards."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MODULE_META.map((mod) => {
              const Icon = mod.icon
              return (
                <div
                  key={mod.code}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${mod.badgeStyle}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-bold text-cockpit-navy">
                        {mod.code}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold text-cockpit-navy">{mod.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{mod.intro}</p>

                    <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                      {mod.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Eligibility, Why Choose AOT & Career Pathway (with Icons) */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Eligibility Criteria */}
          <div className="space-y-6">
            <SectionHeading
              tone="light"
              eyebrow="ELIGIBILITY CRITERIA"
              title="Who Should Join This Program"
              description="Built for CPL / Frozen ATPL holders and final-stage student pilots aiming for domestic or international airline cockpits."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {ELIGIBILITY_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-800">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-extrabold text-cockpit-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Why Choose AOT + Career Pathway */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-700">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-2xl font-black text-cockpit-navy">
                  Why Choose Aviators Of Tomorrow
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {WHY_CHOOSE_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-800">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 text-sm font-extrabold text-cockpit-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{item.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-2xl font-black text-cockpit-navy">Career Pathway</h2>
              </div>
              <div className="space-y-3">
                {CAREER_PATHWAYS.map((path) => {
                  const Icon = path.icon
                  return (
                    <div
                      key={path.title}
                      className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-cockpit-navy">{path.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">{path.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor & Direct Enrollment Form */}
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

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2.5">
                <Plane className="h-5 w-5 text-sky-700" aria-hidden="true" />
                <h3 className="text-lg font-black text-cockpit-navy">Take Off With Confidence</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Your airline cockpit journey starts here. Aviators Of Tomorrow’s Airline
                Preparation Classes provide the guidance, confidence, and technical edge needed to
                navigate written exams, aptitude tests, simulator checks, and airline panel
                interviews.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/programs"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-4 text-xs font-bold text-cockpit-navy transition-colors hover:bg-slate-100"
                >
                  Explore All Programs →
                </Link>
                <Link
                  href="/pilot-guide"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-4 text-xs font-bold text-cockpit-navy transition-colors hover:bg-slate-100"
                >
                  Explore Pilot Guides →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadInquiryForm
              defaultProgram="IndiGo Cadet Pilot Programme"
              source="airline_preparation_classes"
              title="Enroll or Book Demo: Airline Prep"
              subtitle="Speak with our Airline Captains on upcoming small-batch schedules, fast-track slots & mock boards."
            />
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={COMBINED_FAQS}
        title="Airline Preparation Classes — Frequently Asked Questions"
        description="Official eligibility, batch duration, aptitude platforms & career pathway answers verified by Aviators Of Tomorrow faculty."
        tone="light"
      />
    </>
  )
}
