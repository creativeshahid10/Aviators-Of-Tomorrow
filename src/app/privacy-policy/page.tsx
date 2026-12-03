import { PolicyDocumentView, type PolicySectionItem } from '@/components/ui/PolicyDocumentView'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Privacy Policy | Aviators Of Tomorrow',
  description:
    'Read how Aviators Of Tomorrow Pvt. Ltd. collects, stores, and protects student inquiry, mock test, and scholarship verification data.',
  path: '/privacy-policy',
})

const SECTIONS: PolicySectionItem[] = [
  {
    heading: '1. Information Collected via Counseling Forms',
    body: [
      'When you submit an eligibility quiz, demo request, brochure inquiry, or mock test score on Aviators Of Tomorrow, we collect only the details you voluntarily enter—typically your full name, phone number (+91 format), email address, current Class 12/academic status, and interested aviation program.',
      'Public informational pages set zero session tracking cookies (PHPSESSID or authentication tracking cookies) while browsing.',
    ],
  },
  {
    heading: '2. Purpose of Processing & Zero Spam Commitment',
    body: [
      'Contact details are used strictly by Aviators Of Tomorrow admissions counselors and Airline Captain mentors to share syllabus details, verify Class XII merit scholarship tiers, confirm demo class timings, and assist with DGCA registration workflows.',
      'We do not sell, rent, or distribute student phone numbers or academic records to unrelated third-party telemarketing agencies.',
    ],
  },
  {
    heading: '3. Data Storage, Security & Deletion Requests',
    body: [
      'Lead records are stored securely with server-side Row-Level Security controls. You may request review, correction, or removal of your inquiry record at any time by writing to info@aotcrew.com or calling +91 93106 70588.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocumentView
      badge="PRIVACY & DATA PROTECTION"
      title="Privacy Policy"
      summary="How Aviators Of Tomorrow Pvt. Ltd. handles applicant contact details, DGCA eligibility inquiries, and counseling communications transparently."
      lastUpdated="November 2026"
      breadcrumbLabel="Privacy Policy"
      path="/privacy-policy"
      sections={SECTIONS}
    />
  )
}
