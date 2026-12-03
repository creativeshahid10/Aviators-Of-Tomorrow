import { PolicyDocumentView, type PolicySectionItem } from '@/components/ui/PolicyDocumentView'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Terms & Conditions | Aviators Of Tomorrow',
  description:
    'Academic enrollment terms, 10-student micro-batch guidelines, online classroom conduct, and intellectual property terms at Aviators Of Tomorrow.',
  path: '/terms-and-conditions',
})

const SECTIONS: PolicySectionItem[] = [
  {
    heading: '1. Ground School Scope & Regulatory Compliance',
    body: [
      `${SITE_CONFIG.legalName} provides structured DGCA ground theory classes, WPC RTR(A) coaching, 20 hours of simulator orientation, and Airline Cadet selection preparation at ${SITE_CONFIG.address} and via official Live Online batches.`,
      'Final pilot licenses, Computer Numbers, Class 1/2 medical clearances, and flying hours are governed independently by the Directorate General of Civil Aviation (DGCA), WPC Ministry, and approved Flying Training Organisations (FTOs).',
    ],
  },
  {
    heading: '2. Micro-Batch Enrollment & Attendance Discipline',
    body: [
      'Classroom and Live Online ground batches are capped at 10 students per batch and commence on the 1st of every month unless formally notified otherwise.',
      'Students enrolled in Progressive Scholarship tracks must maintain required academic attendance (minimum 90% under written agreement conditions) and abide by examination integrity standards.',
    ],
  },
  {
    heading: '3. Study Material & Intellectual Property',
    body: [
      'All digital mock tests, Captain lecture notes, presentation slides, and summary question banks issued by Aviators Of Tomorrow remain strictly for individual enrolled student study and may not be redistributed commercially.',
    ],
  },
]

export default function TermsAndConditionsPage() {
  return (
    <PolicyDocumentView
      badge="INSTITUTIONAL TERMS"
      title="Terms & Conditions"
      summary="General academic terms governing Aviators Of Tomorrow classroom training, live interactive batches, simulator access, and mock portal usage."
      lastUpdated="November 2026"
      breadcrumbLabel="Terms & Conditions"
      path="/terms-and-conditions"
      sections={SECTIONS}
    />
  )
}
