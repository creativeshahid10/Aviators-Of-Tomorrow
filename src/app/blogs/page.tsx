import { ArrowRight, BookOpen, Calendar } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { PILOT_BLOG_ARTICLES } from '@/data/blogs'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Pilot Career & DGCA Exam Blog | Aviators Of Tomorrow',
  description:
    'Read Airline Captain strategies on DGCA 2027 exam planning, Air Navigation numericals, Class 1/2 medicals & choosing Indian or overseas FTOs.',
  path: '/blogs',
})

export default function BlogsIndexPage() {
  return (
    <>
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
              { name: 'Blog & Articles', path: '/blogs' },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-hero-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-cockpit-navy">
                <BookOpen className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                CAPTAIN BRIEFINGS &amp; EXAM STRATEGIES
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                DGCA Ground Study &amp; Indian Airline Career Insights
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Actionable exam playbooks, flying school vetting checklists, and transparent cost
                guidance authored by Aviators Of Tomorrow mentors.
              </p>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source="blogs_directory"
                title="Ask a Captain About Your Study Plan"
                subtitle="Get custom DGCA exam attempt order & Class XII scholarship guidance."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PILOT_BLOG_ARTICLES.map((post) => (
              <Link
                key={post.slug}
                href={post.path}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm transition-all hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <Image
                      src={post.featuredImage || '/images/mega-dgca-cpl.webp'}
                      alt={post.title}
                      width={640}
                      height={360}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-3 p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-sky-900">
                      <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-700">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-xl font-black text-cockpit-navy">{post.title}</h2>
                    <p className="line-clamp-3 text-sm leading-relaxed text-slate-800">
                      {post.directAnswer}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 px-6 py-4 text-sm font-bold text-sky-900">
                  <span>{post.authorName}</span>
                  <span className="inline-flex items-center gap-1">
                    Read Briefing <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
