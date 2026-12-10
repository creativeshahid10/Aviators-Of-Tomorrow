import { PolicyDocumentView, type PolicySectionItem } from '@/components/ui/PolicyDocumentView'
import { buildRouteMetadata } from '@/lib/seo/metadata'

export const metadata = buildRouteMetadata({
  title: 'Scholarship & Refund Policy | Aviators Of Tomorrow',
  description:
    'Transparent terms for Stage 1 Class XII fee waivers (₹40,000–₹70,000 off ₹2,90,000), Stage 3 flight sponsorship & tuition refunds at AOT.',
  path: '/refund-and-scholarship-policy',
})

const SECTIONS: PolicySectionItem[] = [
  {
    heading: '1. Stage 1 Immediate Class XII Admission Waiver',
    body: [
      'Against our base 6-subject DGCA CPL Ground School + 30 hours simulator fee of ₹2,90,000 (before applicable taxes), verified Class XII percentage unlocks immediate tuition waivers at admission: Above 90% (₹70,000 Off / ₹2,20,000 net), 80%–90% (₹60,000 Off / ₹2,30,000 net), 70%–80% (₹50,000 Off / ₹2,40,000 net), and 60%–70% (₹40,000 Off / ₹2,50,000 net).',
      'Original Class XII mark sheet verification must be completed prior to net fee adjustment. Scholarships are deducted upfront rather than deferred as post-course cashbacks.',
    ],
  },
  {
    heading: '2. Stage 2 & Stage 3 Progressive Flight Sponsorship',
    body: [
      'Candidates scoring 90%+ in all 6 DGCA subjects on their first attempt within 6 months while fulfilling 90% batch attendance qualify under written sponsorship agreement terms for Stage 3 up to 100% flight-training sponsorship support.',
      'All conditions, partner flying school terms, accommodation/meals provisions, and milestone dates are signed transparently prior to batch induction.',
    ],
  },
  {
    heading: '3. Seat Reservation & Tuition Adjustment Guidelines',
    body: [
      'Because batches are strictly capped at 10 seats, seat-booking tokens lock your upcoming 1st-of-month cohort allocation. Batch transfers or eligible refund requests must be submitted in writing to info@aotcrew.com before formal course commencement and syllabus kit issuance.',
    ],
  },
]

export default function RefundAndScholarshipPolicyPage() {
  return (
    <PolicyDocumentView
      badge="SCHOLARSHIP & FEE GOVERNANCE"
      title="Scholarship & Refund Policy"
      summary="Complete clarity on AOT Stage 1 immediate Class XII waivers, Stage 3 written flight-training sponsorship milestones, and seat reservation terms."
      lastUpdated="November 2026"
      breadcrumbLabel="Scholarship & Refund Policy"
      path="/refund-and-scholarship-policy"
      sections={SECTIONS}
    />
  )
}
