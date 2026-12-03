import { Award, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { CITY_HUBS } from '@/data/catalog'
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants/site'

/** Dark full-width PixelSquad-inspired 5-column footer with verified Dwarka campus details. */
export function Footer() {
  const topPrograms: { label: string; href: string }[] = NAV_LINKS.programs
    .flatMap((group) => [...group.items])
    .slice(0, 7)

  return (
    <footer className="bg-cockpit-obsidian pb-24 pt-14 text-slate-200 md:pb-12">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <Image
                src="/images/aot-logo.webp"
                alt={`${SITE_CONFIG.name} — Excellence in Aviation`}
                width={185}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-200">
              {SITE_CONFIG.legalName} — {SITE_CONFIG.tagline}. Micro batches of{' '}
              {SITE_CONFIG.stats.batchSize} led by senior commercial commanders with{' '}
              {SITE_CONFIG.stats.experience} airline experience.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-200">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.stats.passRate} Success Track
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.stats.rating}/5 Google Rated ({SITE_CONFIG.stats.reviewCount})
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Courses
            </h3>
            <ul className="mt-3 space-y-1">
              {topPrograms.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Pilot Guides &amp; Academy
            </h3>
            <ul className="mt-3 space-y-1">
              {NAV_LINKS.guides.slice(0, 4).map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {guide.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about-us"
                  className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  About AOT &amp; Campus
                </Link>
              </li>
              <li>
                <Link
                  href="/faculty-and-mentors"
                  className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Airline Captain Faculty
                </Link>
              </li>
              <li>
                <Link
                  href="/student-results-hall-of-fame"
                  className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Student Results &amp; Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Pilot Career Blogs
                </Link>
              </li>
              {CITY_HUBS.slice(0, 2).map((city) => (
                <li key={city.path}>
                  <Link
                    href={city.path}
                    className="inline-flex min-h-[48px] items-center text-sm text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    Pilot Training in {city.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Location &amp; Contact
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="inline-flex min-h-[48px] items-center gap-2 font-semibold text-white hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <Phone className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.secondaryPhoneE164}`}
                  className="inline-flex min-h-[48px] items-center gap-2 text-slate-200 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{SITE_CONFIG.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex min-h-[48px] items-center gap-2 text-slate-200 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-200 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/eligibility-quiz"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Eligibility Quiz
            </Link>
            <Link
              href="/pilot-guide/pilot-training-cost-calculator"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Cost Calculator
            </Link>
            <Link
              href="/free-resources/dgca-mock-test"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Mock Test
            </Link>
            <Link
              href="/free-resources/syllabus-download"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Syllabus PDF
            </Link>
            <Link
              href="/refund-and-scholarship-policy"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Scholarship &amp; Refund Policy
            </Link>
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex min-h-[48px] items-center hover:text-amber-300"
            >
              Terms
            </Link>
            <Link href="/sitemap.xml" className="inline-flex min-h-[48px] items-center hover:text-amber-300">
              XML Sitemap
            </Link>
            <Link href="/llms.txt" className="inline-flex min-h-[48px] items-center hover:text-amber-300">
              AI Profile (llms.txt)
            </Link>
            <Link href="/robots.txt" className="inline-flex min-h-[48px] items-center hover:text-amber-300">
              Robots
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
