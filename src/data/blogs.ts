import type { FaqEntry } from '@/types/aviation'

export interface PilotBlogArticle {
  slug: string
  path: string
  category: string
  publishedAt: string
  readTime: string
  authorName: string
  title: string
  metaTitle: string
  metaDescription: string
  directAnswer: string
  sections: { heading: string; body: string }[]
  faqs: FaqEntry[]
}

export const PILOT_BLOG_ARTICLES: PilotBlogArticle[] = [
  {
    slug: 'dgca-exam-calendar-strategy-2026',
    path: '/blogs/dgca-exam-calendar-strategy-2026',
    category: 'DGCA Exam Strategy',
    publishedAt: '2026-03-15',
    readTime: '5 min read',
    authorName: 'Captain Rohit Sharma',
    title: 'DGCA 2026 Exam Calendar & 90-Day Paper Clearance Strategy',
    metaTitle: 'DGCA 2026 Exam Strategy Guide | Aviators Of Tomorrow',
    metaDescription:
      'Plan your DGCA Navigation, Meteorology, Air Regulations & Technical exam order in 2026 to clear all papers in your first attempt.',
    directAnswer:
      'Clearing all 6 DGCA CPL subjects within 4 to 6 months starts by pairing Aviation Meteorology and Air Regulations with progressive Air Navigation numericals in your first cycle, locking 70%+ first-attempt passes without burnout.',
    sections: [
      {
        heading: '1. Pair High-Scoring Theory With Navigation Numericals',
        body: 'In our 10-student micro batches at Dwarka Sector 7 and Live Online, students build confidence early with Aviation Meteorology (IC Joshi + METAR/TAF synoptic charts) and Air Regulations while practicing daily dead-reckoning and plotting problems for Air Navigation.',
      },
      {
        heading: '2. Finish Technical General Before Specific Aircraft Viva',
        body: 'Understanding turbine propulsion, hydraulics, pressurization, and electrical bus logic makes C-172 / DA42 Technical Specific and future A320/B737 Type Rating transitions dramatically smoother.',
      },
      {
        heading: '3. How 90%+ Scores Unlock AOT Stage 3 Sponsorship',
        body: 'Alongside immediate ₹40,000–₹70,000 Class XII admission waivers on our ₹2,90,000 base fee, scoring 90%+ across all 6 DGCA subjects on your first attempt within 6 months unlocks eligibility for Stage 3 100% flight-training sponsorship.',
      },
    ],
    faqs: [
      {
        question: 'In what order should beginners take DGCA CPL papers?',
        answer:
          'Most mentors recommend attempting Aviation Meteorology, Air Regulations, and Air Navigation first, followed closely by Technical General, Technical Specific, and WPC RTR(A).',
      },
    ],
  },
  {
    slug: 'how-to-clear-air-navigation-first-attempt',
    path: '/blogs/how-to-clear-air-navigation-first-attempt',
    category: 'Subject Mastery',
    publishedAt: '2026-03-28',
    readTime: '6 min read',
    authorName: 'Captain Rohit Sharma',
    title: 'How to Clear DGCA Air Navigation on Your First Attempt',
    metaTitle: 'Clear DGCA Air Navigation Exam | Aviators Of Tomorrow',
    metaDescription:
      'Avoid the most common Air Navigation calculation traps: wind triangle speed, 1-in-60 rule, CRP-5 flight computer & Pariksha time management.',
    directAnswer:
      'Most candidates miss DGCA Air Navigation not from theory gaps, but from slow CRP-5 flight computer execution under timer pressure. Mastering mental 1-in-60 corrections, plotting accuracy, and timed Pariksha CBT drills guarantees confident 80%+ scores.',
    sections: [
      {
        heading: 'Master CRP-5 & Mental Wind Triangle Sanity Checks',
        body: 'Before reading off the CRP-5 slide rule, estimate drift direction and groundspeed increase/decrease mentally so fat-finger cursor slips never cost 2 marks per numerical.',
      },
      {
        heading: 'Integrate Simulator Intercepts With Radio Aids Theory',
        body: 'Using Aviators Of Tomorrow 20-hour simulator integration turns abstract VOR radials, RMI indications, and holding entry sectors into intuitive visual cockpit pictures.',
      },
    ],
    faqs: [
      {
        question: 'Is Air Navigation the toughest DGCA CPL written exam?',
        answer:
          'Air Navigation has the broadest numerical scope (General Navigation, Radio Aids, Instruments, Flight Planning & Mass/Balance), which is why Captain-guided timed numerical practice is critical.',
      },
    ],
  },
  {
    slug: 'choosing-flying-school-india-vs-south-africa-2026',
    path: '/blogs/choosing-flying-school-india-vs-south-africa-2026',
    category: 'Career Roadmap',
    publishedAt: '2026-04-06',
    readTime: '6 min read',
    authorName: 'Capt. Senior Commander & Ground Team',
    title: 'Choosing a Flying School in 2026: India vs South Africa vs USA',
    metaTitle: 'India vs South Africa vs USA FTO | Aviators Of Tomorrow',
    metaDescription:
      'Unbiased Airline Captain checklist before paying flying school advances: DGCA conversion timeline, weather windows, fleet ratio & hidden fees.',
    directAnswer:
      'Always clear your DGCA ground exams and Computer Number in India BEFORE wiring large flying school deposits abroad. Completing DGCA theory first protects your medical window and shortens India vs South Africa/USA CPL completion by 4 to 6 months.',
    sections: [
      {
        heading: 'Verify Instructor-to-Aircraft Availability First',
        body: 'Ask prospective FTOs in India, South Africa, New Zealand, or the USA about average monthly solo/dual hours flown per student across monsoon or winter visibility months.',
      },
      {
        heading: 'Lock Ground Theory First at AOT Dwarka or Live Online',
        body: 'Students who clear all 6 DGCA exams upfront arrive at flying school knowing performance charts, airspace rules, and radio phraseology, saving expensive remedial hours.',
      },
    ],
    faqs: [
      {
        question: 'Should I join an FTO before clearing DGCA ground exams?',
        answer:
          'Clearing DGCA theory papers first is strongly recommended so you can focus 100% on flight safety and fast hour-building once you start flying.',
      },
    ],
  },
]

export function getBlogArticleBySlug(slug: string): PilotBlogArticle | undefined {
  return PILOT_BLOG_ARTICLES.find((post) => post.slug === slug)
}
