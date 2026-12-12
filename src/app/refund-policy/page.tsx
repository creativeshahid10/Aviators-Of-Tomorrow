import { PolicyDocumentView, type PolicySectionItem } from '@/components/ui/PolicyDocumentView'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Refund Policy | Aviators Of Tomorrow',
  description:
    'Official Aviators Of Tomorrow Refund Policy: 3-day registration fee refund window, course cancellation, 14-working-day processing, and Grievance Redressal.',
  path: '/refund-policy',
})

const SECTIONS: PolicySectionItem[] = [
  {
    heading: '1. Registration Fee Refund Window (First 3 Days)',
    body: [
      'At Aviators Of Tomorrow, we strive to provide the highest quality pilot training experience. We understand that circumstances may change, and we have established the following refund policy to ensure fairness and transparency.',
      'A student can apply for a refund of the registration fee paid ONLY within the first 3 days from the date of payment of the registration fee for the particular course irrespective of the fact whether the same was attended by the student or not. After the expiry of the first said 3 days, the student will not have the right to seek any refund (full or part) on the fee paid.',
    ],
  },
  {
    heading: '2. Cancellation of Course by Aviators Of Tomorrow',
    body: [
      'In the unlikely event that Aviators Of Tomorrow cancels a course, all fees paid will be fully refunded.',
    ],
  },
  {
    heading: '3. Refund Process',
    body: [
      'To initiate a refund, students must submit a written request to the Admissions Office, clearly stating the reason for withdrawal.',
      'If the refund sought is within the purview of the Refund Policy as laid down by Aviators Of Tomorrow, the said refund will be processed within maximum 14 working days from the date of receiving the complete withdrawal request.',
      'All refunds will be made through the original mode of payment.',
    ],
  },
  {
    heading: '4. Special Circumstances',
    body: [
      'In cases of severe illness, accident, or other extraordinary circumstances that prevent a student from continuing the course, the management may consider a refund, in part or full at the sole discretion of Aviators Of Tomorrow management. Proper documentation, as asked by Aviators Of Tomorrow, must be provided to support such requests.',
    ],
  },
  {
    heading: '5. Expulsion',
    body: [
      'In case of expulsion due to misconduct or violation of institute rules, no refund will be issued.',
    ],
  },
  {
    heading: '6. Grievance Redressal & Policy Updates',
    body: [
      'Any disputes regarding refunds will be addressed by the Grievance Redressal Committee of Aviators Of Tomorrow. The decision of the committee will be final and binding.',
      'We reserve the right to modify this refund policy at any time. Any changes will be posted on our website. For any clarifications regarding this refund policy, please contact our Admissions Office at admissions@aotcrew.com.',
    ],
  },
]

export default function RefundPolicyPage() {
  return (
    <PolicyDocumentView
      badge="OFFICIAL REFUND GOVERNANCE"
      title="Refund Policy"
      summary="Official Aviators Of Tomorrow refund terms covering the 3-day registration fee window, 14-working-day processing, special circumstances, and Grievance Redressal."
      lastUpdated="2027"
      breadcrumbLabel="Refund Policy"
      path="/refund-policy"
      sections={SECTIONS}
    />
  )
}
