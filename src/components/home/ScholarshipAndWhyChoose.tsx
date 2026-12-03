import {
  ArrowRight,
  Award,
  BookCheck,
  Check,
  Compass,
  FileSignature,
  GraduationCap,
  Info,
  Plane,
  RotateCcw,
  ShieldCheck,
  Star,
  Trophy,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SITE_CONFIG } from '@/lib/constants/site'
import { formatINR } from '@/lib/utils'

const WHY_CARDS = [
  {
    title: '10-Student Micro Batches',
    desc: 'Personal captain attention with zero crowded hall lectures.',
    icon: Users,
    tone: 'bg-sky-50 text-sky-800',
  },
  {
    title: '30+ Yrs Airline Captains',
    desc: '100,000+ consolidated flying hours guiding your concepts.',
    icon: Award,
    tone: 'bg-amber-50 text-amber-800',
  },
  {
    title: '20 Hrs Simulator Included',
    desc: 'Hands-on cockpit orientation inside our CPL programme.',
    icon: Plane,
    tone: 'bg-emerald-50 text-emerald-800',
  },
  {
    title: 'Scholarship at Admission',
    desc: 'Class XII marks cut your fee immediately from day one.',
    icon: GraduationCap,
    tone: 'bg-indigo-50 text-indigo-800',
  },
  {
    title: '100% Flight Scholarship Path',
    desc: 'Unlock Stage 3 flight funding with 90%+ first-attempt DGCA scores.',
    icon: ShieldCheck,
    tone: 'bg-sky-50 text-sky-800',
  },
  {
    title: 'Written Sponsorship Deed',
    desc: 'Every benefit, accommodation & condition documented upfront.',
    icon: FileSignature,
    tone: 'bg-amber-50 text-amber-800',
  },
  {
    title: 'NIOS Non-PCM Support',
    desc: 'Guided Physics & Maths pathway for Commerce & Arts aspirants.',
    icon: Compass,
    tone: 'bg-emerald-50 text-emerald-800',
  },
  {
    title: '100% Job Assistance*',
    desc: 'Airline interview, ADAPT / CUT-E & placement career support.',
    icon: BookCheck,
    tone: 'bg-indigo-50 text-indigo-800',
  },
] as const

/**
 * Combines PixelSquad's sticky-left + 4x2 grid layout with the official
 * AOT Progressive Scholarship 2026–2027 slab breakdown.
 */
export function ScholarshipAndWhyChoose() {
  return (
    <section id="scholarship" className="scroll-mt-24 bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1480px] space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Sticky Intro + 4x2 Icon Grid */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            <SectionHeading
              tone="light"
              eyebrow="WHY CHOOSE AOT"
              title="Why Future Pilots Choose Aviators Of Tomorrow"
              description="Built for parents seeking transparency and aspirants targeting 1st-attempt DGCA clearance."
            />
            <Link
              href="/#eligibility-quiz"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-cockpit-navy px-6 text-sm font-bold text-white shadow-md transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
            >
              <span>Check Your Eligibility</span>
              <ArrowRight className="h-4 w-4 text-amber-300" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:col-span-8">
            {WHY_CARDS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.tone}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold text-cockpit-navy">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Official AOT Progressive Scholarship 2026–2027 Breakdown */}
        <div id="scholarship-block" className="border-t border-slate-100 pt-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E2F1] bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-cockpit-navy shadow-sm sm:text-xs">
                <GraduationCap className="h-4 w-4 shrink-0 text-cockpit-navy" aria-hidden="true" />
                <span>AOT PROGRESSIVE SCHOLARSHIP 2026 – 2027</span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-[#0F172A] sm:text-3xl lg:whitespace-nowrap lg:text-[30px] xl:text-[36px]">
                Get Your <span className="text-[#0D4E9C]">Scholarship</span> at Admission — Not
                After Waiting Years
              </h2>

              <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                Your Class XII marks unlock immediate ground-school fee waivers up to ₹70,000, and
                top DGCA performance unlocks up to 100% flight-training sponsorship.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[#F3DC99] bg-gradient-to-b from-[#FEF6DB] to-[#FDEAA8] px-5 py-2.5 text-center shadow-[0_10px_24px_-10px_rgba(245,158,11,0.35)]">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#784A04]">
                Base 6-Subject Fee
              </p>
              <p className="mt-0.5 text-2xl font-black tracking-tight text-cockpit-navy sm:text-[26px]">
                {formatINR(SITE_CONFIG.scholarship.baseFeeInr)}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Stage 1 Class XII Table */}
            <div className="flex min-w-0 flex-col lg:col-span-7">
              <div
                id="scholarship-stage1-card"
                className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.08)] sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cockpit-navy text-[#F59E0B] shadow-sm">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A] sm:text-[13px]">
                    Stage 1 · Immediate Admission Scholarship (Class XII Marks)
                  </h3>
                </div>

                <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200/90">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F1F5FA] text-[10px] font-extrabold uppercase tracking-wider text-[#0F172A] sm:text-[11px]">
                      <tr>
                        <th className="px-3 py-2.5 sm:px-4">Class XII %</th>
                        <th className="px-2 py-2.5 text-center sm:px-4">Scholarship Waiver</th>
                        <th className="px-3 py-2.5 text-right sm:px-4">Net Fee You Pay</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {SITE_CONFIG.scholarship.tiers.map((tier) => (
                        <tr key={tier.label} className="transition-colors hover:bg-slate-50/70">
                          <td className="px-3 py-2.5 font-medium text-[#0F172A] sm:px-4">
                            {tier.label}
                          </td>
                          <td className="px-2 py-2.5 text-center sm:px-4">
                            <span className="inline-flex whitespace-nowrap items-center rounded-md border border-[#CBEED6] bg-[#EAF9EE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#116530] sm:text-xs">
                              {formatINR(tier.discountInr)} Off
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-3 py-2.5 text-right font-extrabold text-cockpit-navy sm:px-4">
                            {formatINR(tier.netFeeInr)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Refund Model vs The AOT Way + Stage 2 & 3 */}
            <div className="flex min-w-0 flex-col justify-between gap-3.5 lg:col-span-5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#F5C6CE] bg-[#FDF2F4] p-4 shadow-sm">
                  <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#9F1239]">
                    <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#A61B38]" aria-hidden="true" />
                    <span>Traditional Refund Model</span>
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs font-medium text-[#0F172A]">
                    <li className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C81E3E] text-white"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>Pay the full fee upfront</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C81E3E] text-white"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>Wait till course ends</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C81E3E] text-white"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>Refund only after conditions</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-cockpit-slate bg-cockpit-navy p-4 text-white shadow-lg">
                  <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-white">
                    <Star className="h-3.5 w-3.5 shrink-0 fill-aviation-gold text-aviation-gold" aria-hidden="true" />
                    <span>The AOT Way</span>
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs font-medium text-slate-100">
                    <li className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>Scholarship applied at admission</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>Lower net fee from day one</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>100% flight scholarship milestone</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div
                id="scholarship-stage23-card"
                className="flex flex-1 flex-col justify-center rounded-2xl border border-[#C6DDF5] bg-gradient-to-br from-[#EDF5FE] to-[#E2EFFC] p-4 sm:p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BBD6F2] bg-white text-[#0B479D] shadow-sm">
                    <Plane className="h-5 w-5 -rotate-12 fill-current" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-cockpit-navy sm:text-xs">
                      Stage 2 &amp; 3 · Unlock 100% Flight-Training Scholarship
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A] sm:text-[13px]">
                      Score <strong>90%+ in all 6 DGCA subjects</strong> on your 1st attempt within
                      6 months (90% attendance) to unlock{' '}
                      <strong>100% flight-training sponsorship</strong> including accommodation &amp;
                      meals under a written agreement.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center rounded-full border border-[#C6DDF5] bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#0B479D]">
                        90%+ in 6 Subjects
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#C6DDF5] bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#0B479D]">
                        100% Flight + Stay &amp; Meals
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#C6DDF5] bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#0B479D]">
                        Written Sponsorship Deed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-2 px-1 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-[#0B479D]" aria-hidden="true" />
            <p>
              Fees shown are before applicable taxes. Subject to Class XII mark sheet verification
              &amp; written sponsorship agreement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
