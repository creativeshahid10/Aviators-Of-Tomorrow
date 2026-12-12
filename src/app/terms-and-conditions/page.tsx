import { PolicyDocumentView, type PolicySectionItem } from '@/components/ui/PolicyDocumentView'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Terms of Service | Aviators Of Tomorrow',
  description:
    'Official Terms of Service for Aviators Of Tomorrow covering acceptance of terms, use license, enrollment & fees, training conduct, IP, and New Delhi jurisdiction.',
  path: '/terms-and-conditions',
})

const SECTIONS: PolicySectionItem[] = [
  {
    heading: '1. Acceptance of Terms',
    body: [
      'By accessing or using the Aviators Of Tomorrow website and services, you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.',
    ],
  },
  {
    heading: '2. Use License',
    body: [
      'Permission is granted to temporarily download one copy of the materials (information or software) on Aviators Of Tomorrow’s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:',
      '• Modify or copy the materials; use the materials for any commercial purpose or public display; attempt to decompile or reverse engineer any software contained on Aviators Of Tomorrow’s website; remove any copyright or other proprietary notations; or transfer the materials to another person or “mirror” the materials on any other server.',
    ],
  },
  {
    heading: '3. Disclaimer',
    body: [
      'The materials on Aviators Of Tomorrow’s website are provided on an “as is” basis. Aviators Of Tomorrow makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.',
    ],
  },
  {
    heading: '4. Limitations',
    body: [
      'In no event shall Aviators Of Tomorrow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Aviators Of Tomorrow’s website, even if Aviators Of Tomorrow or an authorized representative has been notified orally or in writing of the possibility of such damage.',
    ],
  },
  {
    heading: '5. Accuracy of Materials & 6. Links',
    body: [
      'The materials appearing on Aviators Of Tomorrow’s website could include technical, typographical, or photographic errors. Aviators Of Tomorrow does not warrant that any of the materials on its website are accurate, complete, or current, and may make changes at any time without notice.',
      'Aviators Of Tomorrow has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Aviators Of Tomorrow. Use of any such linked website is at the user’s own risk.',
    ],
  },
  {
    heading: '7. Modifications',
    body: [
      'Aviators Of Tomorrow may revise these Terms of Service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms of Service.',
    ],
  },
  {
    heading: '8. Enrollment and Fees',
    body: [
      'Enrollment in Aviators Of Tomorrow’s training programs is subject to meeting all eligibility criteria and successful completion of the admission process.',
      'All fees must be paid as per the schedule provided. Failure to pay fees on time may result in suspension or termination from the program. Refund policies are as per the terms mentioned in the enrollment agreement.',
    ],
  },
  {
    heading: '9. Training and Conduct',
    body: [
      'Students are expected to adhere to all safety protocols and instructions given by instructors. Any misconduct, violation of safety rules, or behavior deemed detrimental to the training environment may result in immediate dismissal from the program.',
    ],
  },
  {
    heading: '10. Intellectual Property & 11. Privacy Policy',
    body: [
      'All content, materials, and curricula provided by Aviators Of Tomorrow are protected by copyright and other intellectual property laws. Reproduction or distribution of these materials without express written consent is strictly prohibited.',
      'Your use of Aviators Of Tomorrow’s website and services is also governed by our Privacy Policy, which is incorporated into these Terms of Service by reference.',
    ],
  },
  {
    heading: '12. Governing Law & 13. Contact Information',
    body: [
      'These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in New Delhi.',
      'If you have any questions about these Terms of Service, please contact us at info@aotcrew.com. By using our services, you acknowledge that you have read and understood these Terms of Service and agree to be bound by them.',
    ],
  },
]

export default function TermsAndConditionsPage() {
  return (
    <PolicyDocumentView
      badge="TERMS OF SERVICE"
      title="Terms of Service"
      summary="Official Terms of Service governing access to Aviators Of Tomorrow’s website, enrollment, fee schedules, training conduct, intellectual property, and New Delhi jurisdiction."
      lastUpdated="2027"
      breadcrumbLabel="Terms of Service"
      path="/terms-and-conditions"
      sections={SECTIONS}
    />
  )
}
