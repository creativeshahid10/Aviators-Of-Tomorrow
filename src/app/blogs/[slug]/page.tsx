import { ArrowRight, Calendar, UserCheck } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { LeadInquiryForm } from '@/components/ui/LeadInquiryForm'
import { ProgramActionButtons } from '@/components/ui/ProgramActionButtons'
import { PILOT_BLOG_ARTICLES, getBlogArticleBySlug } from '@/data/blogs'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { buildBlogPostingSchema } from '@/lib/seo/schema'

export const dynamicParams = false

export function generateStaticParams() {
  return PILOT_BLOG_ARTICLES.map((post) => ({ slug: post.slug }))
}

interface BlogArticleProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogArticleProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogArticleBySlug(slug)
  if (!post) return {}

  return buildRouteMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: post.path,
    image: post.featuredImage,
  })
}

export default async function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = await params
  const post = getBlogArticleBySlug(slug)
  if (!post) {
    notFound()
  }

  const otherArticles = PILOT_BLOG_ARTICLES.filter((item) => item.slug !== post.slug).slice(0, 6)

  return (
    <>
      <JsonLd data={buildBlogPostingSchema(post)} />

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
              { name: 'Blogs', path: '/blogs' },
              { name: post.category, path: post.path },
            ]}
          />

          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                <span className="rounded-full bg-hero-pill px-3.5 py-1.5 text-cockpit-navy">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                  {post.publishedAt} • {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-700">
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.authorName}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-cockpit-navy sm:text-5xl">
                {post.title}
              </h1>

              <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lg backdrop-blur-md">
                <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  Executive Summary
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {post.directAnswer}
                </p>
              </div>

              <ProgramActionButtons tone="light" programName="DGCA CPL Ground Classes" />
            </div>

            <div className="lg:col-span-5">
              <LeadInquiryForm
                source={`blog_${post.slug}`}
                title="Download Full DGCA Study Plan"
                subtitle="Speak directly with an AOT admissions counselor about your subject timetable & batch dates."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          {post.featuredImage ? (
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <Image
                src={post.featuredImage}
                alt={post.title}
                width={1200}
                height={675}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}

          {post.sections.map((section, idx) => (
            <article
              key={`${section.heading}-${idx}`}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-xl font-black text-cockpit-navy sm:text-2xl">{section.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-800 sm:text-base">
                {section.body}
              </p>
            </article>
          ))}

          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-black text-cockpit-navy">More Captain Briefings</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {otherArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={other.path}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
                >
                  <p className="text-base font-black text-cockpit-navy">{other.title}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-900">
                    Read Article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        faqs={post.faqs}
        title="Article FAQs"
        description="Verified clarifications from Aviators Of Tomorrow instructional team."
      />
    </>
  )
}
