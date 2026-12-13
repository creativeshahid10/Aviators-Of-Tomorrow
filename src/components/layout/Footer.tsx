import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { SITE_CONFIG } from '@/lib/constants/site'

const COURSE_LINKS = [
  { label: 'All Programs', href: '/programs' },
  { label: 'DGCA CPL Ground Classes', href: '/programs/dgca-cpl-ground-classes' },
  { label: 'Air Navigation', href: '/programs/dgca-air-navigation' },
  { label: 'Meteorology', href: '/programs/dgca-aviation-meteorology' },
  { label: 'Air Regulations', href: '/programs/dgca-air-regulations' },
  { label: 'Tech General', href: '/programs/dgca-technical-general' },
  { label: 'Tech Specific', href: '/programs/dgca-technical-specific' },
  { label: 'RTR(A)', href: '/programs/rtr-aero-classes' },
  { label: 'Airline Prep Classes', href: '/airline-preparation-classes' },
  { label: 'Air India Cadet', href: '/programs/air-india-cadet-programme' },
  { label: 'SpiceJet Cadet', href: '/programs/spicejet-cadet-pilot-programme' },
  { label: 'ADAPT / COMPASS', href: '/programs/cadet-aptitude-test-prep' },
  { label: 'CASS Interview', href: '/programs/airline-interview-cass-prep' },
  { label: 'Foreign CPL', href: '/programs/foreign-cpl-conversion' },
  { label: 'Type Rating', href: '/programs/type-rating-prep' },
  { label: 'ATPL Theory', href: '/programs/atpl-ground-classes' },
]

const GUIDE_LINKS = [
  { label: 'All Guides', href: '/pilot-guide' },
  { label: 'Become a Pilot', href: '/pilot-guide/how-to-become-a-pilot-in-india' },
  { label: 'Class 1 Medical', href: '/pilot-guide/dgca-class-1-medical' },
  { label: 'Class 2 Medical', href: '/pilot-guide/dgca-class-2-medical' },
  { label: 'Computer Number', href: '/pilot-guide/dgca-computer-number' },
  { label: 'NIOS Eligibility', href: '/pilot-guide/nios-pilot-eligibility' },
  { label: '12th Non-PCM', href: '/pilot-guide/pilot-training-after-12th-arts-commerce' },
  { label: 'Pilot Salary 2027', href: '/pilot-guide/pilot-salary-in-india-2027' },
  { label: 'India vs Abroad', href: '/pilot-guide/pilot-training-cost-india-vs-abroad' },
  { label: 'CPL vs Cadet', href: '/pilot-guide/conventional-cpl-vs-cadet-program' },
  { label: 'DGCA Exam Rule', href: '/pilot-guide/dgca-exam-pattern-and-passing-criteria' },
  { label: '30-Hr Simulator', href: '/pilot-guide/flight-simulator-training-cpl' },
]

const ACADEMY_TOOL_LINKS = [
  { label: 'Eligibility Quiz', href: '/eligibility-quiz' },
  { label: 'Pilot Training Cost Calculator', href: '/pilot-guide/pilot-training-cost-calculator' },
  { label: 'DGCA Mock Test', href: '/free-resources/dgca-mock-test' },
  { label: 'Syllabus Download', href: '/free-resources/syllabus-download' },
  { label: 'Book Free Counseling', href: '/book-free-counseling' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Faculty & Mentors', href: '/faculty-and-mentors' },
  { label: 'Hall of Fame & Reviews', href: '/student-results-hall-of-fame' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Payments', href: '/payments' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Contact Us', href: '/contact' },
]

const CITY_LINKS = [
  { label: 'Dwarka Sec 7 Hub', href: '/dgca-ground-classes-in-dwarka-delhi' },
  { label: 'Palam & Enclave', href: '/pilot-training-in-palam-mahavir-enclave' },
  { label: 'Janakpuri & Dabri', href: '/pilot-training-in-janakpuri' },
  { label: 'Gurgaon & Kapashera', href: '/pilot-training-in-gurgaon' },
  { label: 'Noida & East NCR', href: '/pilot-training-in-noida' },
  { label: 'Delhi', href: '/pilot-training-in-delhi' },
  { label: 'Mumbai', href: '/pilot-training-in-mumbai' },
  { label: 'Bangalore', href: '/pilot-training-in-bangalore' },
  { label: 'Jaipur', href: '/pilot-training-in-jaipur' },
  { label: 'Chandigarh', href: '/pilot-training-in-chandigarh' },
  { label: 'Chennai', href: '/pilot-training-in-chennai' },
  { label: 'Hyderabad', href: '/pilot-training-in-hyderabad' },
  { label: 'Pune', href: '/pilot-training-in-pune' },
  { label: 'Ahmedabad', href: '/pilot-training-in-ahmedabad' },
  { label: 'Kolkata', href: '/pilot-training-in-kolkata' },
]

/** Site-wide high-contrast Footer categorizing all AOT pages with compact naming. */
export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-cockpit-navy py-10 text-white">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-slate-800 pb-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <Image
                src="/images/aot-logo.webp"
                alt={`${SITE_CONFIG.name} — Excellence in Aviation`}
                width={185}
                height={60}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="max-w-md text-xs leading-relaxed text-slate-200 sm:text-sm">
              {SITE_CONFIG.legalName} — {SITE_CONFIG.tagline}. Micro batches of{' '}
              {SITE_CONFIG.stats.batchSize} led by senior commercial commanders with{' '}
              {SITE_CONFIG.stats.experience} airline experience.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.stats.rating}/5 Google Rated ({SITE_CONFIG.stats.reviewCount})
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aviators Of Tomorrow on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aviators Of Tomorrow on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aviators Of Tomorrow on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.61 4.14 7.5 5.25 7.5C6.36 7.5 7.25 6.61 7.25 5.5C7.25 4.39 6.36 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.29 8.22C14.37 8.22 13.51 9.27 13.04 10.02V8.5H9.67C9.72 9.45 9.67 19.5 9.67 19.5H13.04V13.36C13.04 13.02 13.07 12.69 13.17 12.45C13.43 11.79 14.03 11.11 15.05 11.11C16.38 11.11 17.03 12.12 17.03 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Aviators Of Tomorrow on WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-3 text-xs text-slate-200 sm:grid-cols-3 lg:col-span-7">
            <div className="flex items-start gap-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <span>{SITE_CONFIG.address}</span>
            </div>
            <div className="space-y-1 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
              <a
                href={`tel:${SITE_CONFIG.phoneE164}`}
                className="flex items-center gap-2 font-semibold text-white hover:text-sky-300"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.secondaryPhoneE164}`}
                className="flex items-center gap-2 text-slate-300 hover:text-sky-300"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{SITE_CONFIG.secondaryPhoneDisplay}</span>
              </a>
            </div>
            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900/50 p-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 font-medium text-slate-200 hover:text-sky-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Categorized Complete Site Directory */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              DGCA &amp; Cadet Courses
            </h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-0.5">
              {COURSE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex py-1 text-xs font-medium text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Pilot Career Guides
            </h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-0.5">
              {GUIDE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex py-1 text-xs font-medium text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Free Tools &amp; Academy
            </h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-0.5">
              {ACADEMY_TOOL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex py-1 text-xs font-medium text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              City Training Hubs
            </h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-0.5">
              {CITY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex py-1 text-xs font-medium text-slate-200 transition-colors hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-5 text-xs text-slate-300 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.legalName} All rights reserved.
            </p>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
              •
            </span>
            <a
              href="https://www.pixelsquad.in/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
            >
              Design | Develop | Maintain by Pixel Squad
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/#scholarship" className="py-1 hover:text-amber-300">
              Scholarship
            </Link>
            <Link href="/refund-policy" className="py-1 hover:text-amber-300">
              Refund Policy
            </Link>
            <Link href="/payments" className="py-1 hover:text-amber-300">
              Payments
            </Link>
            <Link href="/disclaimer" className="py-1 hover:text-amber-300">
              Disclaimer
            </Link>
            <Link href="/privacy-policy" className="py-1 hover:text-amber-300">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="py-1 hover:text-amber-300">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
