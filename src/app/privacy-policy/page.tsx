import { PolicyDocumentView, type PolicySectionItem } from '@/components/ui/PolicyDocumentView'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Privacy Policy | Aviators Of Tomorrow',
  description:
    'Read Aviators Of Tomorrow’s Privacy Policy covering personal information collected, data protection measures, user rights, cookies, and data retention.',
  path: '/privacy-policy',
})

const SECTIONS: PolicySectionItem[] = [
  {
    heading: '1. Who We Are',
    body: [
      'Our website address is: https://aviatorsoftomorrow.com.',
      'Welcome to Aviators Of Tomorrow’s Privacy Policy. This comprehensive document outlines our commitment to protecting your privacy and explains in detail how we collect, use, disclose, and safeguard your personal information. By accessing our website (aviatorsoftomorrow.com) or using our aviation training services, you consent to the practices described in this policy.',
    ],
  },
  {
    heading: '2. Information We Collect',
    body: [
      'Personal Information: Full name (as on official documents), email address, phone number, postal address, date of birth, educational background (institutions attended, degrees, certifications), relevant aviation employment history, passport details (for international students or training programs), aviation medical examination information, and emergency contact information.',
      'Automatically Collected Information: IP address (to analyze traffic and prevent malicious activities), browser type/version, operating system, pages visited and time spent, referring website, date/time of visit, device information (screen resolution and device type), and language preferences.',
    ],
  },
  {
    heading: '3. How We Use Your Information',
    body: [
      'We use your information to customize training programs, enhance course relevance, send training progress updates and policy notifications, respond to inquiries, evaluate program eligibility, process payments, maintain training history records, comply with aviation regulations and legal requests, conduct surveys/marketing (with your consent), and improve training methodologies.',
    ],
  },
  {
    heading: '4. Data Protection Measures',
    body: [
      'At Aviators Of Tomorrow, we prioritize the security of your personal information using industry-standard encryption during transmission and storage, strict access controls for authorized personnel only, regular security audits, employee data-protection training, secure database systems, data minimization, and third-party service vetting.',
    ],
  },
  {
    heading: '5. Your Rights and Choices',
    body: [
      'As a user of Aviators Of Tomorrow, you have the Right to Access, Right to Rectification, Right to Erasure, Right to Restrict Processing, Right to Data Portability, Right to Object (including direct marketing), and Right to Withdraw Consent at any time by contacting us.',
    ],
  },
  {
    heading: '6. Cookies & Third-Party Services',
    body: [
      'We use Essential cookies, Analytical cookies, Functional cookies, and Advertising cookies (which you can manage via browser settings).',
      'We may use third-party payment processors, analytics providers, CRM systems, email platforms, and cloud storage providers strictly to perform tasks on our behalf, or share information with your consent, to comply with legal obligations, or to protect our rights and safety.',
    ],
  },
  {
    heading: '7. International Transfers, Data Retention & Updates',
    body: [
      'When transferring data outside your country of residence to provide aviation training services, we ensure appropriate safeguards and legal compliance. We retain personal data only as long as necessary for ongoing relationships, legal obligations, and statutory limitations.',
      'We may update this Privacy Policy from time to time and post changes on this page. For questions or data requests, contact us at info@aotcrew.com or +91 93106 70588.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocumentView
      badge="PRIVACY & DATA PROTECTION"
      title="Privacy Policy"
      summary="Official Aviators Of Tomorrow Privacy Policy detailing personal & technical data collection, security controls, user rights, cookies, and retention."
      lastUpdated="2027"
      breadcrumbLabel="Privacy Policy"
      path="/privacy-policy"
      sections={SECTIONS}
    />
  )
}
