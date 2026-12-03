import type {
  BreadcrumbList,
  Course,
  EducationalOccupationalProgram,
  EducationalOrganization,
  FAQPage,
  Person,
  WithContext,
} from 'schema-dts'
import { SITE_CONFIG } from '@/lib/constants/site'
import type {
  AviationProgram,
  BreadcrumbItem,
  FacultyProfile,
  FaqEntry,
} from '@/types/aviation'

export function buildOrganizationSchema(): WithContext<EducationalOrganization> {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    telephone: SITE_CONFIG.phoneE164,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'D-406, Ramphal Chowk, Sector 7 Dwarka',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110077',
      addressCountry: 'IN',
    },
    sameAs: [SITE_CONFIG.url],
  }
}

export function buildCourseSchema(
  program: AviationProgram,
  instructor?: FacultyProfile
): WithContext<Course> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: program.title,
    description: program.directAnswer,
    url: `${SITE_CONFIG.url}${program.path}`,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      sameAs: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'D-406, Ramphal Chowk, Sector 7 Dwarka',
        addressLocality: 'New Delhi',
        postalCode: '110077',
        addressCountry: 'IN',
      },
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['Online', 'Offline'],
      courseWorkload: 'PT4H',
      ...(instructor
        ? {
            instructor: {
              '@type': 'Person',
              name: instructor.name,
              jobTitle: instructor.role,
            },
          }
        : {}),
    },
    educationalCredentialAwarded: program.examTarget,
  }
}

export function buildEducationalProgramSchema(
  program: AviationProgram
): WithContext<EducationalOccupationalProgram> {
  const isFlagshipCpl = program.slug === 'dgca-cpl-ground-classes'

  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: program.title,
    description: program.directAnswer,
    url: `${SITE_CONFIG.url}${program.path}`,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'D-406, Ramphal Chowk, Sector 7 Dwarka',
        addressLocality: 'New Delhi',
        postalCode: '110077',
        addressCountry: 'IN',
      },
    },
    educationalCredentialAwarded: program.examTarget,
    occupationalCredentialAwarded: program.examTarget,
    occupationalCategory: 'Commercial Aircraft Pilots',
    educationalProgramMode: 'blended',
    maximumEnrollment: 10,
    programType:
      program.category === 'airline_cadet'
        ? 'Airline Cadet Pilot Preparation'
        : program.category === 'conversion'
          ? 'Foreign CPL Conversion Coaching'
          : 'DGCA Pilot Ground School',
    programPrerequisites: '10+2 with Physics & Mathematics (or NIOS On-Demand Exam)',
    financialAidEligible:
      'AOT Progressive Scholarship 2026-2027 (₹40,000-₹70,000 Class XII waiver)',
    ...(isFlagshipCpl
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: SITE_CONFIG.scholarship.baseFeeInr,
            availability: 'https://schema.org/InStock',
            url: `${SITE_CONFIG.url}${program.path}`,
          },
        }
      : {}),
  }
}

export function buildFaqSchema(faqs: FaqEntry[]): WithContext<FAQPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildPersonSchema(instructor: FacultyProfile): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: instructor.name,
    jobTitle: instructor.role,
    description: `${instructor.credentials}. ${instructor.flightHours} flight hours.`,
    worksFor: {
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  }
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  }
}

export function buildBlogPostingSchema(post: {
  title: string
  metaDescription: string
  path: string
  publishedAt: string
  authorName: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    url: `${SITE_CONFIG.url}${post.path}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.authorName,
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  }
}
