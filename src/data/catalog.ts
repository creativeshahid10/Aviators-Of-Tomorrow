import type {
  AviationProgram,
  CityHubPage,
  FacultyProfile,
  FaqEntry,
  PilotGuidePage,
  StudentReview,
} from '@/types/aviation'

export const FACULTY_PROFILES: FacultyProfile[] = [
  {
    id: 'capt-senior-commander',
    name: 'Captain & Ground Team',
    role: 'Chief Ground Instructor & Commercial Airline Captain',
    credentials: 'ATPL Holder • 35+ Years Airline Experience Across Faculty',
    flightHours: '100,000+ hrs (Team Consolidated)',
    airlineExperience: 'A320 / B737 Commercial & Civil Flight Operations',
    specialties: ['Air Navigation', 'Airline Cadet Prep (ADAPT / CUT-E)', 'RTR(A)'],
    bio: 'Mastering CPL concepts in exclusive batches of maximum 10 students, with personalised instruction & hands-on simulator experience for real-world understanding.',
  },
  {
    id: 'capt-met-instructor',
    name: 'Senior DGCA Meteorology & Regulations Faculty',
    role: 'Subject Matter Expert & Aviation Examiner Mentor',
    credentials: 'DGCA Certified Ground Instructor • Ex-Command Flight Instructor',
    flightHours: '15,000+ hrs',
    airlineExperience: 'Commercial & Institutional Flight Training',
    specialties: ['Aviation Meteorology', 'Air Regulations', 'Foreign CPL Conversion'],
    bio: 'Simplifies METAR/TAF synoptic decoding, DGCA CAR amendments, and conversion navigation papers for 1st-attempt clearance.',
  },
]

export const VERIFIED_REVIEWS: StudentReview[] = [
  {
    id: 'rev-vishvesh',
    name: 'Vishvesh Shukla',
    initials: 'VS',
    role: 'DGCA CPL Student • Dwarka Batch',
    programTag: 'DGCA CPL Ground Classes',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Best place to become a pilot! With only 10 students per batch, training is deeply personalized and instructors share practical airline cockpit experiences.',
    avatarTone: 'sky',
  },
  {
    id: 'rev-ganesh',
    name: 'Ganesh Kumawat',
    initials: 'GK',
    role: 'DGCA Ground Theory Graduate',
    programTag: 'Air Navigation & Met',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Clear conceptual teaching for Navigation numericals and Aviation Meteorology. Doubt clearing sessions with active airline captains gave me total exam confidence.',
    avatarTone: 'amber',
  },
  {
    id: 'rev-prince',
    name: 'Prince Yadav',
    initials: 'PY',
    role: 'Commercial Pilot Aspirant',
    programTag: 'IndiGo Cadet Prep',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Structured mock tests, Computer Number support, and personal mentoring in every class. The small batch size makes sure no student gets left behind.',
    avatarTone: 'emerald',
  },
  {
    id: 'rev-ravi',
    name: 'Ravi Yadav',
    initials: 'RY',
    role: 'CPL Ground Batch • Live Online',
    programTag: 'CPL Ground School',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Even from outside Delhi, live interactive classes feel like sitting right inside the Dwarka classroom. Cleared my papers smoothly on the first attempt.',
    avatarTone: 'indigo',
  },
  {
    id: 'rev-rajat',
    name: 'Rajat Chandela',
    initials: 'RC',
    role: 'Cadet Pilot Aspirant',
    programTag: 'ADAPT & Interview Prep',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Hands-on aptitude drills and airline panel mock interviews helped me master situational judgment and technical fundamentals without stress.',
    avatarTone: 'sky',
  },
  {
    id: 'rev-krishna',
    name: 'Krishna Nagpal',
    initials: 'KN',
    role: 'DGCA Exam Candidate',
    programTag: 'Air Regulations & Tech',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Instructors break down tough DGCA regulations and aircraft systems logically rather than forcing rote memorization. Highly recommended for serious pilots.',
    avatarTone: 'amber',
  },
  {
    id: 'rev-krish',
    name: 'Krish Suneja',
    initials: 'KS',
    role: 'Aviation Student • Delhi NCR',
    programTag: 'RTR(A) Prep',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Real ATC phraseology drills and mock viva boards built my transmission fluency rapidly. Best aviation ground mentorship in Dwarka.',
    avatarTone: 'emerald',
  },
  {
    id: 'rev-shubhu',
    name: 'Shubhu Rawat',
    initials: 'SR',
    role: '12th Non-PCM Pilot Pathway',
    programTag: 'NIOS & CPL Foundation',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Guided me end-to-end from NIOS Maths & Physics planning and Class 2 Medicals right into ground theory classes. Zero confusion at any stage.',
    avatarTone: 'indigo',
  },
  {
    id: 'rev-zeeshan',
    name: 'Zeeshan Ashrafi',
    initials: 'ZA',
    role: 'Foreign CPL Conversion Candidate',
    programTag: 'Foreign CPL Conversion',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Fast-track guidance for returning pilots covering DGCA conversion papers, logbook documentation, and RTR clearance efficiently.',
    avatarTone: 'sky',
  },
  {
    id: 'rev-mansi',
    name: 'Mansi Bhatt',
    initials: 'MB',
    role: 'Airline Cadet Candidate',
    programTag: 'Air India & Akasa CPP',
    date: 'Verified Google Review',
    rating: 5,
    quote:
      'Supportive environment, sharp CBT mock tests, and honest mentorship from real airline commanders. Truly stands out among pilot academies.',
    avatarTone: 'amber',
  },
]

export const CORE_PROGRAMS: AviationProgram[] = [
  {
    slug: 'dgca-cpl-ground-classes',
    path: '/programs/dgca-cpl-ground-classes',
    category: 'dgca_ground',
    title: 'DGCA CPL Ground Classes',
    shortTitle: 'DGCA CPL Ground School',
    metaTitle: 'DGCA CPL Ground Classes in India | Aviators Of Tomorrow',
    metaDescription:
      'Clear all 6 DGCA CPL subjects + 30 hrs simulator in 10-student batches. Fee ₹2,90,000 with up to ₹70,000 Class XII scholarship.',
    tagline: 'Complete 6-subject DGCA theory mastery + 30 hrs simulator led by Airline Captains.',
    directAnswer:
      'Aviators Of Tomorrow offers a 6-8 month 6-subject DGCA CPL Ground Classes program covering Air Navigation, Meteorology, Air Regulations, Technical General, Technical Specific, and RTR(A) plus 30 hours of simulator training in 10-student micro batches (₹2,90,000 base fee, Class XII waivers ₹40,000–₹70,000, 98%+ success track).',
    duration: '6–8 Months',
    mode: 'Dwarka Sec 7 Delhi + Pan-India Live Online',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA CPL 6-Subject Theory & RTR(A)',
    passingMark: '70% per subject',
    highlights: [
      'All 6 DGCA subjects including RTR(A) + 30 hours simulator training included',
      'Focused 10-student micro batches at Sector 7 Dwarka & Pan-India Live Online',
      'Immediate Class XII scholarship waiver (₹40,000–₹70,000 off ₹2,90,000 base fee)',
      'Computer Number, Class 2/1 Medical guidance & weekly DGCA CBT mock tests',
    ],
    modules: [
      {
        code: 'DGCA-NAV',
        title: 'Air Navigation (General, Radio & Instruments)',
        topics: ['Dead Reckoning & Plotter', 'VOR / DME / ILS / GNSS', 'Flight Planning & Mass-Balance'],
        hours: '90 hrs',
      },
      {
        code: 'DGCA-MET',
        title: 'Aviation Meteorology',
        topics: ['Atmosphere & Pressure Systems', 'METAR / TAF / SIGMET Decoding', 'Indian Climatology & Monsoons'],
        hours: '60 hrs',
      },
      {
        code: 'DGCA-REG',
        title: 'Air Regulations & ATC Procedures',
        topics: ['ICAO Annexes & Rules of the Air', 'DGCA CARs & Licensing', 'Airspace Classification & Separation'],
        hours: '55 hrs',
      },
      {
        code: 'DGCA-TECH',
        title: 'Technical General & Technical Specific',
        topics: ['Aerodynamics & Jet Propulsion', 'Aircraft Electrical & Hydraulics', 'C-172 / PA-28 / DA42 Systems'],
        hours: '75 hrs',
      },
    ],
    faqs: [
      {
        question: 'What is the passing score for DGCA CPL exams?',
        answer:
          'The passing score for every DGCA CPL theory examination (Air Navigation, Meteorology, Air Regulations, Technical General, and Technical Specific) is 70%.',
      },
      {
        question: 'Can I join DGCA ground classes from outside Delhi?',
        answer:
          'Yes. Aviators Of Tomorrow conducts interactive Pan-India live online batches parallel to our Delhi NCR offline center with full mock test portal access.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'dgca-air-navigation',
    path: '/programs/dgca-air-navigation',
    category: 'dgca_ground',
    title: 'DGCA Air Navigation Ground Classes',
    shortTitle: 'Air Navigation',
    metaTitle: 'DGCA Air Navigation Classes | Aviators Of Tomorrow',
    metaDescription:
      'Master DGCA Air Navigation (General Nav, Radio Nav, Instruments, Flight Planning) with Airline Captains and mock tests.',
    tagline: 'Conquer General Nav, Radio Aids, Flight Planning, and Instruments in one attempt.',
    directAnswer:
      'DGCA Air Navigation covers General Navigation, Radio Navigation, Flight Instruments, and Flight Planning. Aviators Of Tomorrow breaks down numericals, CRP-5 flight computer calculations, and plotting with step-by-step practice drills.',
    duration: '8 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA Air Navigation Paper',
    passingMark: '70%',
    highlights: [
      'CRP-5 Flight Computer & 1-in-60 rule mastery',
      'Radio Aids: NDB, VOR, DME, ILS, Radar & Satellite Nav',
      'Weekly timed CBT numerical drills matching DGCA pattern',
    ],
    modules: [
      {
        code: 'NAV-01',
        title: 'General Navigation & Plotting',
        topics: ['Earth Geometry & Tracks', '1-in-60 Rule & Drift', 'CRP-5 Wind Triangle'],
      },
      {
        code: 'NAV-02',
        title: 'Radio Navigation & Flight Planning',
        topics: ['VOR / ILS / DME / RNAV', 'Fuel & Point of Safe Return', 'Gyro & Pressure Instruments'],
      },
    ],
    faqs: [
      {
        question: 'Why is Air Navigation considered the toughest DGCA exam?',
        answer:
          'Air Navigation combines time-pressured numericals, CRP-5 flight computer calculations, and multi-concept questions from General Nav, Radio Aids, and Instruments.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'dgca-aviation-meteorology',
    path: '/programs/dgca-aviation-meteorology',
    category: 'dgca_ground',
    title: 'DGCA Aviation Meteorology Classes',
    shortTitle: 'Aviation Meteorology',
    metaTitle: 'DGCA Aviation Meteorology Classes | Aviators Of Tomorrow',
    metaDescription:
      'Crack DGCA Aviation Meteorology with real METAR/TAF decoding, Indian climatology, thunderstorms, and mock tests.',
    tagline: 'Master weather systems, METAR/TAF codes, and Indian synoptic meteorology.',
    directAnswer:
      'DGCA Aviation Meteorology prepares pilots to interpret atmospheric pressure, wind shear, icing, thunderstorms, Indian monsoons, and live METAR/TAF reports for safe flight operations and 70%+ DGCA exam scores.',
    duration: '5 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA Aviation Meteorology Paper',
    passingMark: '70%',
    highlights: [
      'Live METAR, SPECI, TAF & SIGMET decoding sessions',
      'Indian monsoon & tropical cyclone synoptic breakdowns',
      'High-yield previous-attempt DGCA Meteorology question banks',
    ],
    modules: [
      {
        code: 'MET-01',
        title: 'Atmosphere, Clouds & Hazardous Weather',
        topics: ['ISA & Altimetry Errors', 'Thunderstorms & Microbursts', 'Airframe Icing & Turbulence'],
      },
      {
        code: 'MET-02',
        title: 'Weather Codes & Indian Climatology',
        topics: ['METAR & TAF Decoding', 'Jet Streams & Western Disturbances', 'SW & NE Monsoons'],
      },
    ],
    faqs: [
      {
        question: 'How long does it take to prepare for DGCA Aviation Meteorology?',
        answer:
          'With structured daily classes and mock question drills, most students complete and clear DGCA Aviation Meteorology within 5 to 6 weeks.',
      },
    ],
    leadInstructorId: 'capt-met-instructor',
  },
  {
    slug: 'dgca-air-regulations',
    path: '/programs/dgca-air-regulations',
    category: 'dgca_ground',
    title: 'DGCA Air Regulations Classes',
    shortTitle: 'Air Regulations',
    metaTitle: 'DGCA Air Regulations Ground Classes | Aviators Of Tomorrow',
    metaDescription:
      'Learn ICAO rules, DGCA CARs, airspace rules, and ATC procedures for the DGCA Air Regulations CPL exam.',
    tagline: 'Clear aviation law, ICAO Annexes, and CAR requirements without rote memorization.',
    directAnswer:
      'DGCA Air Regulations covers Chicago Convention, ICAO Annexes, Rules of the Air, Airspace Classification, Aerodrome standards, and DGCA Civil Aviation Requirements (CARs) needed for CPL theory clearance.',
    duration: '5 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA Air Regulations Paper',
    passingMark: '70%',
    highlights: [
      'Simplified flowcharts for Rules of the Air & VFR/IFR minima',
      'Updated DGCA CAR amendments and FDTL/licensing rules',
      'Scenario-based MCQs for 85%+ scoring potential',
    ],
    modules: [
      {
        code: 'REG-01',
        title: 'International Law & Rules of the Air',
        topics: ['ICAO Annexes 1–19', 'Right of Way & Light Signals', 'VFR & IFR Flight Levels'],
      },
      {
        code: 'REG-02',
        title: 'ATS, Aerodromes & DGCA CARs',
        topics: ['Airspace Classes A–G', 'Wake Turbulence & Separation', 'CPL Licensing & Medical Validity'],
      },
    ],
    faqs: [
      {
        question: 'Is Air Regulations updated with recent DGCA CAR changes?',
        answer:
          'Yes, our syllabus integrates the latest DGCA Civil Aviation Requirements, Pariksha exam updates, and ICAO amendments.',
      },
    ],
    leadInstructorId: 'capt-met-instructor',
  },
  {
    slug: 'dgca-technical-general',
    path: '/programs/dgca-technical-general',
    category: 'dgca_ground',
    title: 'DGCA Technical General & Specific Classes',
    shortTitle: 'Technical General',
    metaTitle: 'DGCA Technical General & Specific | Aviators Of Tomorrow',
    metaDescription:
      'Master Aircraft Systems, Powerplants, Principles of Flight, and C-172 / DA42 Technical Specific exams.',
    tagline: 'From Principles of Flight & Piston/Jet Engines to C-172 and DA42 systems.',
    directAnswer:
      'DGCA Technical General & Specific covers Aerodynamics, Airframes, Piston and Gas Turbine Engines, Electrical, Hydraulics, Pressurization, and aircraft-specific POH systems like Cessna 172 and Diamond DA42.',
    duration: '6 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA Technical General & Technical Specific',
    passingMark: '70%',
    highlights: [
      'Visual 3D schematic explanations of jet & piston engines',
      'Dedicated POH walkthroughs for Cessna 172, PA-28 & DA42',
      'Performance & Mass-and-Balance numerical workshops',
    ],
    modules: [
      {
        code: 'TECH-01',
        title: 'Principles of Flight & Airframes',
        topics: ['Lift, Drag & Stalls', 'Flight Controls & High-Lift Devices', 'Hydraulics & Landing Gear'],
      },
      {
        code: 'TECH-02',
        title: 'Powerplant, Electrics & Aircraft Specific',
        topics: ['4-Stroke Piston & Gas Turbine', 'DC/AC Bus & Alternators', 'Cessna 172 / DA42 POH Systems'],
      },
    ],
    faqs: [
      {
        question: 'Which aircraft are covered under Technical Specific?',
        answer:
          'Students receive targeted POH preparation based on their flying school aircraft, including Cessna 172, Piper PA-28, and Diamond DA42.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'dgca-technical-specific',
    path: '/programs/dgca-technical-specific',
    category: 'dgca_ground',
    title: 'DGCA Technical Specific (C-172 / DA42) Prep',
    shortTitle: 'Technical Specific',
    metaTitle: 'DGCA Technical Specific Classes | Aviators Of Tomorrow',
    metaDescription:
      'Targeted DGCA Technical Specific exam preparation for Cessna 172, Piper PA-28, and Diamond DA42 aircraft.',
    tagline: 'Precision POH and aircraft-type system preparation for flying club returnees.',
    directAnswer:
      'DGCA Technical Specific tests type-specific knowledge of aircraft systems, limitations, emergency procedures, and performance charts from the Pilot Operating Handbook (POH) for Cessna 172, Piper Archer, or Diamond DA42.',
    duration: '3 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA Technical Specific',
    passingMark: '70%',
    highlights: [
      'POH limitations, fuel systems, and V-speeds memorization guides',
      'Single-engine & multi-engine trainer system comparisons',
      'Full-length Technical Specific CBT practice tests',
    ],
    modules: [
      {
        code: 'SPEC-01',
        title: 'Single-Engine & Twin-Engine POH',
        topics: ['Cessna 172S / G1000 Systems', 'Piper PA-28 / DA42 Austro Engines', 'Weight, Balance & Performance'],
      },
    ],
    faqs: [
      {
        question: 'When should I take the DGCA Technical Specific exam?',
        answer:
          'You can appear after finalizing your flying school aircraft type or alongside Technical General once your DGCA Computer Number is active.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'rtr-aero-classes',
    path: '/programs/rtr-aero-classes',
    category: 'dgca_ground',
    title: 'RTR(A) Radio Telephony Preparation',
    shortTitle: 'RTR(A) Prep',
    metaTitle: 'RTR(A) Radio Telephony Classes | Aviators Of Tomorrow',
    metaDescription:
      'Clear WPC Ministry RTR(A) Part 1 Transmission & Part 2 Viva with real ATC phraseology and emergency drills.',
    tagline: 'Simulate Part 1 RT Transmission & Part 2 WPC Viva with active airline pilots.',
    directAnswer:
      'Aviators Of Tomorrow offers intensive RTR(A) coaching covering Part 1 Practical Transmission (ATC clearance, position reports, Mayday/Pan-Pan drills) and Part 2 Oral Viva (radio theory, Morse code, and aviation regulations).',
    duration: '4 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'WPC Ministry RTR(A) License',
    passingMark: 'WPC Exam Board Clearance',
    highlights: [
      'Live cockpit RT simulation panels for Part 1 transmission',
      'High-frequency WPC examiner Viva mock boards',
      'Standard ICAO Doc 9432 radiotelephony phraseology training',
    ],
    modules: [
      {
        code: 'RTR-01',
        title: 'Part 1: Practical RT Transmission',
        topics: ['Flight Plan & Departure Clearance', 'En-route & Diversion Calls', 'Emergency & Urgency Traffic'],
      },
      {
        code: 'RTR-02',
        title: 'Part 2: Viva Voce & Radio Theory',
        topics: ['VHF/HF Propagation & SELCAL', 'Aircraft Equipment & Regulations', 'Mock Examiner Interviews'],
      },
    ],
    faqs: [
      {
        question: 'Is RTR(A) mandatory for Indian CPL?',
        answer:
          'Yes, a valid Flight Radio Telephone Operator’s License (FRTOL) backed by RTR(A) clearance is mandatory to obtain an Indian DGCA CPL.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'air-india-cadet-programme',
    path: '/programs/air-india-cadet-programme',
    category: 'airline_cadet',
    title: 'Air India Cadet Pilot Programme Prep',
    shortTitle: 'Air India Cadet Prep',
    metaTitle: 'Air India Cadet Pilot Programme Prep | Aviators Of Tomorrow',
    metaDescription:
      'Crack Air India Cadet Pilot selection (CUT-E / COMPASS aptitude, psychometric & panel interview) with Airline Captains.',
    tagline: 'Structured coaching for Air India Cadet selection and partner FTO assessments.',
    directAnswer:
      'Our Air India Cadet Programme prep readies candidates for CUT-E / COMPASS cognitive testing, English proficiency, psychometric profiling, and final airline HR & technical interview boards.',
    duration: '6 Weeks',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'Air India Cadet Selection',
    passingMark: 'Airline Panel Selection',
    highlights: [
      'CUT-E & COMPASS cognitive and multitasking test simulations',
      'Aviation leadership & Tata/Air India competency interview prep',
      'DGCA ground school bridge modules included',
    ],
    modules: [
      {
        code: 'CPP-AI-1',
        title: 'CUT-E / COMPASS & Psychometrics',
        topics: ['Monitoring & Reaction Speed', 'Spatial Orientation & Memory', 'Personality Profiling Strategy'],
      },
      {
        code: 'CPP-AI-2',
        title: 'Airline Board & Simulator Readiness',
        topics: ['Team Problem-Solving', 'Technical & Aerodynamics Basics', '1-on-1 Captain Mock Panels'],
      },
    ],
    faqs: [
      {
        question: 'Can Commerce/Arts students apply for Cadet Pilot Programs via NIOS?',
        answer:
          'Yes, once you clear 12th Maths and Physics via NIOS On-Demand exams and meet the FTO percentage criteria, you can apply for cadet selections.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'cadet-aptitude-test-prep',
    path: '/programs/cadet-aptitude-test-prep',
    category: 'airline_cadet',
    title: 'Cadet Aptitude Testing (ADAPT / COMPASS / CUT-E)',
    shortTitle: 'ADAPT / COMPASS Prep',
    metaTitle: 'ADAPT, COMPASS & CUT-E Pilot Prep | Aviators Of Tomorrow',
    metaDescription:
      'Master ADAPT, COMPASS, and CUT-E airline cadet psychometric and joystick aptitude tests in Delhi and Online.',
    tagline: 'Beat cognitive, joystick coordination, and psychometric screening tests confidently.',
    directAnswer:
      'Our Cadet Aptitude Testing course trains candidates specifically for ADAPT, COMPASS, and CUT-E assessments used by IndiGo, Air India, and international FTOs—covering multitasking, mental math, spatial orientation, and basic flight dynamics.',
    duration: '3 Weeks Intensive',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st & 15th of Every Month',
    examTarget: 'ADAPT / COMPASS / CUT-E Screening',
    passingMark: 'Top Percentile Score',
    highlights: [
      'Hands-on joystick tracking & instrument scan training',
      'Speed-maths and aviation physics formula bank',
      'Personalized feedback on reaction latency & accuracy',
    ],
    modules: [
      {
        code: 'APT-01',
        title: 'Cognitive & Psychomotor Modules',
        topics: ['FAST / Ball Game Coordination', 'Slalom & Instrument Scan', 'Working Memory & Multitasking'],
      },
    ],
    faqs: [
      {
        question: 'How early should I start ADAPT or CUT-E preparation?',
        answer:
          'Starting 3 to 4 weeks before your scheduled FTO screening gives sufficient time to build consistent multitasking reflexes and mental math speed.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'foreign-cpl-conversion',
    path: '/programs/foreign-cpl-conversion',
    category: 'conversion',
    title: 'Foreign CPL License Conversion (DGCA)',
    shortTitle: 'Foreign CPL Conversion',
    metaTitle: 'Foreign CPL Conversion DGCA Classes | Aviators Of Tomorrow',
    metaDescription:
      'Fast-track DGCA conversion classes for USA, South Africa, Canada, and Australia flying school CPL returnees.',
    tagline: 'Fast-track Composite Paper, Air Regulations, Meteorology & RTR(A) clearance.',
    directAnswer:
      'Foreign CPL Conversion classes prepare pilots returning from USA, South Africa, Canada, New Zealand, or Australia to pass mandatory DGCA conversion papers (Air Regulations, Aviation Meteorology, Navigation/Composite) and RTR(A) quickly.',
    duration: '6 Weeks Fast-Track',
    mode: 'Online Live + Offline Delhi NCR',
    nextBatch: '1st of Every Month',
    examTarget: 'DGCA Foreign License Conversion',
    passingMark: '70% per DGCA Paper',
    highlights: [
      'Targeted conversion exam drills (Regulations, Met, Composite)',
      'eGCA logbook verification & document checklist support',
      'RTR(A) Part 1 & Part 2 integration',
    ],
    modules: [
      {
        code: 'CONV-01',
        title: 'Conversion Ground Subjects',
        topics: ['DGCA Air Regulations & Indian Airspace', 'Indian Climatology & Met', 'Navigation Composite Paper'],
      },
    ],
    faqs: [
      {
        question: 'Which DGCA exams are required for Foreign CPL conversion?',
        answer:
          'Holders of an ICAO-contracting state CPL typically appear for DGCA Air Regulations, Aviation Meteorology, Navigation/Composite (as applicable), and RTR(A) along with Indian check-rides.',
      },
    ],
    leadInstructorId: 'capt-met-instructor',
  },
  {
    slug: 'atpl-ground-classes',
    path: '/programs/atpl-ground-classes',
    category: 'dgca_ground',
    title: 'ATPL (Airline Transport Pilot License) Theory',
    shortTitle: 'ATPL Ground Classes',
    metaTitle: 'DGCA ATPL Theory & Oral Viva | Aviators Of Tomorrow',
    metaDescription:
      'Upgrade from First Officer to Captain with structured DGCA ATPL theory (Navigation, Meteorology, Radio Aids) and Captain upgrade oral Viva coaching.',
    tagline: 'Focused ATPL theory and DGCA Viva prep built around active airline schedules.',
    directAnswer:
      'Our ATPL Ground Classes support First Officers preparing for DGCA ATPL theory exams (Navigation, Meteorology, Radio Aids) and the Captain upgrade oral Viva with flexible scheduling and senior commander mentoring.',
    duration: 'Flexible / Roster-Friendly',
    mode: 'Online Live + Recorded Access',
    nextBatch: 'Rolling Weekly Mentorship',
    examTarget: 'DGCA ATPL Written & Oral Viva',
    passingMark: '70%',
    highlights: [
      'Roster-friendly timings for working First Officers',
      'Mock ATPL Oral Viva panels with Senior Commanders',
      'High-yield Navigation, Met & Radio Aids revision',
    ],
    modules: [
      {
        code: 'ATPL-01',
        title: 'ATPL Written & Oral Viva',
        topics: ['Advanced Flight Planning & Plotting', 'High-Altitude Meteorology', 'ATPL Oral Viva Mock Boards'],
      },
    ],
    faqs: [
      {
        question: 'Are ATPL classes compatible with airline flying rosters?',
        answer:
          'Yes, sessions are scheduled flexibly around line flying rosters with 1-on-1 oral viva prep.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'type-rating-prep',
    path: '/programs/type-rating-prep',
    category: 'conversion',
    title: 'A320 & B737 Type Rating Pre-Entry Prep',
    shortTitle: 'Type Rating Prep',
    metaTitle: 'A320 & B737 Type Rating Prep | Aviators Of Tomorrow',
    metaDescription:
      'Prepare for A320 and B737 Type Rating with Airbus/Boeing systems, FMC automation, SOP callouts & LOFT check readiness.',
    tagline: 'Bridge your CPL into airline jet transition with Airline Captain SOP & FMC systems mentoring.',
    directAnswer:
      'Aviators Of Tomorrow Type Rating Pre-Entry Preparation helps fresh CPL holders master A320/B737 aircraft systems, MCDU/FMC programming, crew coordination callouts, and raw-data IFR profiles before investing in full simulator Type Rating abroad.',
    duration: '4–6 Weeks',
    mode: 'Offline Dwarka + Pan-India Live Online',
    nextBatch: '1st of Every Month',
    examTarget: 'A320 / B737 Type Rating Readiness',
    passingMark: 'TRTO Check Standard',
    highlights: [
      'A320 Normal Laws, FMA modes & ECAM action methodology',
      'B737 NG/MAX systems, FMC flight plan & VNAV/LNAV logic',
      'Airline multi-crew CRM callouts & SOP briefing discipline',
    ],
    modules: [
      {
        code: 'TR-01',
        title: 'Airbus A320 / Boeing 737 Systems & Autoflight',
        topics: ['Hydraulic, Electrical & Bleed Air Schematics', 'FMGC / FMC Route Execution', 'ECAM / QRH Abnormal Flows'],
      },
      {
        code: 'TR-02',
        title: 'Multi-Crew CRM & Airline Screening Transition',
        topics: ['Standard Callouts & PF/PM Monitoring', 'Raw Data ILS & Missed Approach Energy Management', 'Airline Induction Technical Viva'],
      },
    ],
    faqs: [
      {
        question: 'Should fresh CPL holders do pre-Type Rating prep before flying abroad to a TRTO?',
        answer:
          'Yes. Mastering A320 or B737 autoflight logic, memory items, and SOP callouts beforehand reduces simulator stress and prevents extra sim sessions during Type Rating.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'spicejet-cadet-pilot-programme',
    path: '/programs/spicejet-cadet-pilot-programme',
    category: 'airline_cadet',
    title: 'SpiceJet & Regional Cadet Screening Prep',
    shortTitle: 'SpiceJet Cadet Prep',
    metaTitle: 'SpiceJet Cadet Pilot Prep | Aviators Of Tomorrow',
    metaDescription:
      'Complete screening preparation for SpiceJet and domestic airline cadet programs: aptitude, Physics/Maths test, GD & HR panel.',
    tagline: 'Focused aptitude, technical MCQ & Captain panel interview readiness for domestic cadet entries.',
    directAnswer:
      'Our SpiceJet and Regional Airline Cadet Screening Prep trains candidates across computer-based psychomotor tests, Class XII Physics/Maths aviation numericals, group exercises, and airline panel interviews in 10-student Captain-mentored batches.',
    duration: '6 Weeks',
    mode: 'Offline Delhi + Live Online',
    nextBatch: '1st of Every Month',
    examTarget: 'Airline Cadet Assessment Stages 1–3',
    passingMark: 'Airline Benchmark Score',
    highlights: [
      'Psychomotor multitasking & spatial orientation drills',
      'Class XII Physics/Maths & basic aviation knowledge revision',
      'Live mock HR + technical commander panel interviews',
    ],
    modules: [
      {
        code: 'SJ-01',
        title: 'Written Screening & Psychomotor Coordination',
        topics: ['Maths Speed & Vector Mental Math', 'Spatial Orientation & Instrument Scan', 'Situational Judgment Scenarios'],
      },
      {
        code: 'SJ-02',
        title: 'Group Exercise & Final Airline Interview',
        topics: ['Structured CRM Decision Tasks', 'Technical Motivation & B737/Q400 Fleet Awareness', 'Mock Panel Review'],
      },
    ],
    faqs: [
      {
        question: 'Who teaches the technical and panel interview rounds for airline cadet programmes?',
        answer:
          'Mock boards and aptitude feedback are conducted by Senior Commercial Airline Captains who evaluate candidates on airline CRM and leadership readiness.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
  {
    slug: 'airline-interview-cass-prep',
    path: '/programs/airline-interview-cass-prep',
    category: 'airline_cadet',
    title: 'Airline CASS, COMPASS & Crew Panel Prep',
    shortTitle: 'Airline CASS & Panel Prep',
    metaTitle: 'Airline CASS & Crew Interview | Aviators Of Tomorrow',
    metaDescription:
      'Targeted preparation for airline CASS testing, COMPASS psychometric rounds, group tasks & First Officer airline technical viva.',
    tagline: 'Designed for CPL holders and cadet applicants clearing Indian and global airline hiring.',
    directAnswer:
      'Aviators Of Tomorrow CASS and Airline Panel Prep prepares commercial license holders and cadet applicants for psychometric screening, technical ATPL-level oral vivas, flight planning checks, and HR competency interviews.',
    duration: '4 Weeks',
    mode: 'Offline Dwarka + Live Online',
    nextBatch: '1st of Every Month',
    examTarget: 'Airline Technical & Psychometric Selection',
    passingMark: 'Airline Selection Standard',
    highlights: [
      'COMPASS / ADAPT / psychometric reaction & tracking practice',
      'Real-world Jeppesen chart briefing & METAR/NOTAM analysis',
      '1-on-1 Captain mock viva with recorded feedback',
    ],
    modules: [
      {
        code: 'CASS-01',
        title: 'Psychometric & Aeronautical Knowledge Screening',
        topics: ['COMPASS Multitasking Battery', 'Flight Deck Personality Profiling', 'Performance & Weight-Balance Calculations'],
      },
      {
        code: 'CASS-02',
        title: 'Jeppesen Chart Briefing & Airline HR Viva',
        topics: ['SID/STAR & Approach Plate Briefings', 'TEM (Threat & Error Management) Case Studies', 'HR STAR Competency Answers'],
      },
    ],
    faqs: [
      {
        question: 'Is this program suitable for CPL holders applying for First Officer openings?',
        answer:
          'Yes. Both fresh CPL holders targeting Junior First Officer openings and cadet candidates facing airline psychometric panels benefit directly.',
      },
    ],
    leadInstructorId: 'capt-senior-commander',
  },
]

export const PILOT_GUIDES: PilotGuidePage[] = [
  {
    slug: 'how-to-become-a-pilot-in-india',
    path: '/pilot-guide/how-to-become-a-pilot-in-india',
    title: 'How to Become a Commercial Pilot in India (2027 Roadmap)',
    metaTitle: 'How to Become a Pilot in India 2027 | Aviators Of Tomorrow',
    metaDescription:
      'Complete 5-step guide to becoming a pilot in India after 12th: eligibility, DGCA medicals, Computer Number, ground school & cost.',
    directAnswer:
      'To become a commercial pilot in India, complete Class 12 with Physics and Mathematics (or via NIOS), pass DGCA Class 2 and Class 1 medicals, obtain a DGCA Computer Number, clear DGCA ground theory exams (70%+), and complete 200 hours of flying training for a CPL.',
    keySteps: [
      { step: 1, title: '10+2 Physics & Maths Eligibility', summary: 'Minimum 10+2 with PCM or clear Physics & Maths via NIOS On-Demand exams.' },
      { step: 2, title: 'DGCA Class 2 & Class 1 Medicals', summary: 'Get medical fitness assessed by a DGCA-approved doctor on eGCA.' },
      { step: 3, title: 'DGCA Computer Number', summary: 'Apply via Pariksha portal for your unique DGCA examination ID.' },
      { step: 4, title: 'Clear DGCA Ground Exams & RTR(A)', summary: 'Score 70%+ in Navigation, Meteorology, Regulations, Technical & pass RTR(A).' },
      { step: 5, title: '200 Hours Flying & Airline Type Rating', summary: 'Complete flying training (Conventional or Cadet) and prepare for airline selection.' },
    ],
    faqs: [
      {
        question: 'Can I become a pilot without Maths and Physics in 12th in India?',
        answer:
          'Yes. Commerce and Arts students can pass Class 12 Physics and Mathematics through NIOS On-Demand Examinations while preparing for DGCA ground classes.',
      },
    ],
  },
  {
    slug: 'dgca-class-2-medical',
    path: '/pilot-guide/dgca-class-2-medical',
    title: 'DGCA Class 2 & Class 1 Medical Examination Guide',
    metaTitle: 'DGCA Class 1 & 2 Medical Guide | Aviators Of Tomorrow',
    metaDescription:
      'Complete guide to DGCA Class 2 and Class 1 pilot medical tests in India: eGCA booking, vision & ECG tests, empanelled doctors, and AFCME/IAM centers.',
    directAnswer:
      'A DGCA Class 2 Medical is the mandatory first medical clearance before starting pilot training in India, conducted by DGCA-empanelled examiners via eGCA, followed by a Class 1 Medical at IAM/AFCME/approved centers before CPL issuance.',
    keySteps: [
      { step: 1, title: 'Create eGCA Profile', summary: 'Register on DGCA eGCA portal and select an approved Class 2 Medical Examiner.' },
      { step: 2, title: 'Diagnostic Tests', summary: 'Complete vision (6/6 corrected allowed), colour vision (Ishihara), ECG, audiometry, and blood profile.' },
      { step: 3, title: 'Class 1 Upgrade', summary: 'Once Class 2 assessment arrives, book Class 1 initial medical at AFCME, IAM, or approved civil hospitals.' },
    ],
    faqs: [
      {
        question: 'Can I become a pilot if I wear spectacles?',
        answer:
          'Yes, pilots can wear spectacles provided visual acuity corrects to 6/6 and refractive limits meet DGCA norms without disqualifying eye conditions.',
      },
    ],
  },
  {
    slug: 'dgca-computer-number',
    path: '/pilot-guide/dgca-computer-number',
    title: 'DGCA Computer Number Application Guide (Pariksha Portal)',
    metaTitle: 'DGCA Computer Number Guide 2027 | Aviators Of Tomorrow',
    metaDescription:
      'Avoid rejection on your DGCA Computer Number application. Complete document checklist, board verification & Pariksha steps.',
    directAnswer:
      'A DGCA Computer Number is a permanent lifetime roll number issued through the DGCA Pariksha portal required to sit for CPL/ATPL theory examinations, after board verification of 10th and 12th Physics & Maths mark sheets.',
    keySteps: [
      { step: 1, title: 'Board Verification Certificate', summary: 'Obtain official board verification for 10th & 12th mark sheets (CBSE/ICSE/State/NIOS).' },
      { step: 2, title: 'Pariksha Portal Registration', summary: 'Upload photo, signature, passport/ID, and notarized documents per exact pixel specs.' },
      { step: 3, title: 'Physical Dispatch & Approval', summary: 'Track status on Pariksha and resolve any deficiency memos promptly.' },
    ],
    faqs: [
      {
        question: 'How long does it take to get a DGCA Computer Number?',
        answer:
          'With error-free board verification and properly formatted documents, Computer Number approval typically takes 3 to 6 weeks.',
      },
    ],
  },
  {
    slug: 'nios-pilot-eligibility',
    path: '/pilot-guide/nios-pilot-eligibility',
    title: 'NIOS 12th Maths & Physics for Non-Science Pilot Aspirants',
    metaTitle: 'NIOS Pilot Eligibility for Non-PCM | Aviators Of Tomorrow',
    metaDescription:
      'Commerce or Arts in 12th? Learn how NIOS On-Demand exams make you 100% eligible for DGCA CPL and airline cadet programs.',
    directAnswer:
      'Students from Commerce, Arts, or Biology backgrounds can become commercial pilots in India by clearing Class 12 Physics and Mathematics through the National Institute of Open Schooling (NIOS) On-Demand Examination, fully recognized by DGCA.',
    keySteps: [
      { step: 1, title: 'Enroll in NIOS Stream 4 (On-Demand)', summary: 'Register for Physics (312) and Mathematics (311) under Part-Admission / TOC.' },
      { step: 2, title: 'Appear for Exams & Practicals', summary: 'Select flexible exam dates at NIOS regional centers and clear both papers.' },
      { step: 3, title: 'Apply for DGCA Computer Number', summary: 'Submit your combined original 12th + NIOS mark sheet for DGCA verification.' },
    ],
    faqs: [
      {
        question: 'Does DGCA accept NIOS Physics and Mathematics for CPL?',
        answer:
          'Yes, DGCA officially accepts NIOS Class 12 Physics and Mathematics certificates for Computer Number issuance and CPL licensing.',
      },
    ],
  },
  {
    slug: 'pilot-salary-in-india-2027',
    path: '/pilot-guide/pilot-salary-in-india-2027',
    title: 'Commercial Pilot Salary in India 2027 (First Officer to Captain)',
    metaTitle: 'Pilot Salary in India 2027 | Aviators Of Tomorrow',
    metaDescription:
      'Explore realistic 2027 pilot salaries in India across IndiGo, Air India, and Akasa Air from Junior First Officer to Captain.',
    directAnswer:
      'In India (2027), a Junior First Officer on narrow-body jets (A320/B737) typically earns ₹1.5L–₹2.5L per month, Senior First Officers earn ₹3L–₹4.5L per month, and Captains earn ₹6L–₹10L+ per month depending on flying hours and airline.',
    keySteps: [
      { step: 1, title: 'Junior / Second Officer', summary: 'Approx. ₹1.5L – ₹2.5L/month post-Type Rating release on A320/B737.' },
      { step: 2, title: 'Senior First Officer (1,500+ hrs)', summary: 'Approx. ₹3.0L – ₹4.5L/month with sector allowances.' },
      { step: 3, title: 'Airline Captain / Commander', summary: 'Approx. ₹6.0L – ₹10.0L+/month with command upgrade & retention bonuses.' },
    ],
    faqs: [
      {
        question: 'How long does it take to recover pilot training investment in India?',
        answer:
          'Once placed as a commercial First Officer, most pilots recover educational loan commitments within 3 to 5 years as salaries scale with flying hours.',
      },
    ],
  },
  {
    slug: 'dgca-class-1-medical',
    path: '/pilot-guide/dgca-class-1-medical',
    title: 'DGCA Class 1 Medical Examination in India (2027 Checklist)',
    metaTitle: 'DGCA Class 1 Medical Guide 2027 | Aviators Of Tomorrow',
    metaDescription:
      'Learn how to book DGCA Class 1 Initial medical at AFCME Delhi, IAM Bangalore or MEC Kolkata via eGCA: required tests, validity & renewal rules.',
    directAnswer:
      'DGCA Class 1 Initial Medical is mandatory before obtaining a Commercial Pilot License (CPL). After holding an active Class 2 medical assessment file number, applicants book an Initial Class 1 slot on eGCA at IAF centres (AFCME New Delhi, IAM Bangalore, MEC Jorhat/Kolkata) or approved civil centres like Nanavati/Apollo.',
    keySteps: [
      {
        step: 1,
        title: 'Prerequisite: Active Class 2 Assessment',
        summary: 'Ensure your Class 2 CA-35 file and DGCA PMR medical file number are active on eGCA before requesting Class 1 Initial.',
      },
      {
        step: 2,
        title: 'Book Center & Pre-Medical Lab Tests',
        summary: 'Reserve AFCME Delhi, IAM Bangalore, or approved civil hospital slots and complete CBC, Audiometry, ECG, X-Ray & Ophthalmology screening.',
      },
      {
        step: 3,
        title: 'Renewal & Annual Validity Compliance',
        summary: 'Under age 40, single-crew commercial ops follow yearly Class 1 renewals ahead of flight check deadlines.',
      },
    ],
    faqs: [
      {
        question: 'Where is DGCA Class 1 Initial Medical conducted in India?',
        answer:
          'DGCA Class 1 Initial evaluations take place at Indian Air Force boarding centers such as AFCME (Subroto Park, New Delhi) and IAM (Bengaluru) as well as designated DGCA civil centers listed on eGCA.',
      },
      {
        question: 'Can candidates with corrected spectacles clear Class 1 Medical?',
        answer:
          'Yes, provided distant visual acuity corrects to 6/6 in each eye separately and meets DGCA spherical/cylindrical refractive and color-vision Ishihara limits.',
      },
    ],
  },
  {
    slug: 'pilot-training-cost-india-vs-abroad',
    path: '/pilot-guide/pilot-training-cost-india-vs-abroad',
    title: 'Commercial Pilot Training Cost: India vs Abroad (2027)',
    metaTitle: 'Pilot Training Cost India vs Abroad | Aviators Of Tomorrow',
    metaDescription:
      'Compare realistic 2027 CPL flying training costs across India, South Africa, USA & New Zealand including ground school, conversion & Type Rating.',
    directAnswer:
      'Becoming a commercial pilot in 2027 costs between ₹55 Lakhs and ₹85 Lakhs via conventional flying in India or abroad (South Africa/USA/NZ), including ground school (₹2.90L base minus up to ₹70,000 scholarship at AOT), 200 hours of flying, and optional A320/B737 Type Rating.',
    keySteps: [
      {
        step: 1,
        title: 'DGCA Ground School & 30 Hrs Simulator',
        summary: 'Base 6-subject fee ₹2,90,000 (₹2,20,000–₹2,50,000 net with AOT Class XII waivers) — clear papers before flying abroad to avoid renewal gaps.',
      },
      {
        step: 2,
        title: '200 Hours CPL Flying (India vs Overseas)',
        summary: 'India/South Africa typically averages ₹40L–₹52L; USA & New Zealand typically range ₹50L–₹62L including visa, housing, and forex.',
      },
      {
        step: 3,
        title: 'Conversion & Jet Type Rating Buffer',
        summary: 'Budget ₹2.5L–₹3.5L for foreign license conversion check-rides and ₹12L–₹16L for post-CPL Airbus A320 / Boeing B737 Type Rating.',
      },
    ],
    faqs: [
      {
        question: 'Is clearing DGCA Ground Exams before flying abroad cheaper?',
        answer:
          'Yes. Clearing all DGCA exams at Aviators Of Tomorrow before departing for South Africa or the USA keeps your ground clearance fresh, eliminates conversion theory waits on return, and lets you convert faster.',
      },
    ],
  },
  {
    slug: 'conventional-cpl-vs-cadet-program',
    path: '/pilot-guide/conventional-cpl-vs-cadet-program',
    title: 'Conventional CPL vs Airline Cadet Pilot Programme (2027)',
    metaTitle: 'Conventional CPL vs Cadet Program | Aviators Of Tomorrow',
    metaDescription:
      'Detailed comparison of Conventional CPL (India/Abroad) vs IndiGo & Air India Cadet Pilot Programs across cost, timeline, selection & ROI.',
    directAnswer:
      'A Conventional CPL costs ₹55L–₹75L and offers maximum flexibility and lower debt, while an Airline Cadet Pilot Programme (IndiGo/Air India) typically costs ₹95L–₹1.25 Cr with a conditional Letter of Intent (LOI) tied to passing airline aptitude rounds and DGCA exams.',
    keySteps: [
      {
        step: 1,
        title: 'Compare Total Capital & Loan Impact',
        summary: 'Conventional CPL keeps total capital ~₹35L–₹45L lower than bundled cadet tracks, while letting high scorers use AOT Stage 3 sponsorships.',
      },
      {
        step: 2,
        title: 'Evaluate Selection Gates (ADAPT / CUT-E)',
        summary: 'Cadet tracks require clearing ADAPT/CUT-E aptitude, Group Exercises, and airline interviews before flying starts.',
      },
      {
        step: 3,
        title: 'Why Ground School Comes First Either Way',
        summary: 'Strong Navigation, Meteorology & Regulations readiness helps clear cadet technical panels and keeps conventional CPL graduates job-ready.',
      },
    ],
    faqs: [
      {
        question: 'Does Aviators Of Tomorrow prepare students for both Conventional CPL and Cadet Programs?',
        answer:
          'Yes. Our DGCA CPL Ground batches build theory mastery across all 6 subjects while specialized IndiGo, Air India, and Akasa prep tracks cover ADAPT, COMPASS, CUT-E, and Captain panel interviews.',
      },
    ],
  },
  {
    slug: 'dgca-exam-pattern-and-passing-criteria',
    path: '/pilot-guide/dgca-exam-pattern-and-passing-criteria',
    title: 'DGCA Pariksha Exam Pattern, 70% Rule & Attempt Validity',
    metaTitle: 'DGCA Exam Pattern & Passing Marks | Aviators Of Tomorrow',
    metaDescription:
      'Understand DGCA Pariksha CBT pattern, 70% passing criteria, negative marking status, exam cycles & 5-year paper validity for CPL students.',
    directAnswer:
      'DGCA CPL theory papers (Air Navigation, Aviation Meteorology, Air Regulations, Technical General, Technical Specific) are conducted as Computer-Based Tests via Pariksha. Candidates need 70% in every subject, with zero negative marking, and results remain valid for CPL issuance across 5 years.',
    keySteps: [
      {
        step: 1,
        title: 'Target 70%+ Per Subject (No Negative Marking)',
        summary: 'Questions are objective multiple-choice; consistent 85%+ timed CBT mock scoring ensures safe first-attempt exam margins.',
      },
      {
        step: 2,
        title: 'Pariksha Session Scheduling',
        summary: 'DGCA schedules regular quarterly/on-demand examination windows across authorized testing hubs in Delhi, Mumbai, Bengaluru, Chennai & Kolkata.',
      },
      {
        step: 3,
        title: 'Earn AOT Stage 3 90%+ Scholarship Milestone',
        summary: 'Students scoring 90%+ in all 6 DGCA subjects on their 1st attempt within 6 months unlock up to 100% flight-training sponsorship eligibility.',
      },
    ],
    faqs: [
      {
        question: 'Is there negative marking in DGCA CPL theory exams?',
        answer:
          'No, DGCA Pariksha CPL written papers do not have negative marking, though precision conceptual mastery is essential to clear the mandatory 70% threshold.',
      },
    ],
  },
  {
    slug: 'pilot-training-after-12th-arts-commerce',
    path: '/pilot-guide/pilot-training-after-12th-arts-commerce',
    title: 'How to Become a Pilot After 12th Commerce or Arts (NIOS)',
    metaTitle: 'Pilot Training After 12th Arts/Commerce | AOT',
    metaDescription:
      'Complete guide for 12th Commerce, Arts & Biology students to qualify for DGCA CPL via NIOS On-Demand Physics & Mathematics exams.',
    directAnswer:
      'Yes, Commerce, Arts, and PCB students can become commercial pilots in India by clearing Class 12 Physics and Mathematics individually through the National Institute of Open Schooling (NIOS) On-Demand Examination, which DGCA officially recognizes alongside original 10+2 boards.',
    keySteps: [
      {
        step: 1,
        title: 'Register for NIOS Stream 1 / Part-Admission',
        summary: 'Apply only for the missing subjects (Physics and/or Mathematics) via NIOS official portal while keeping your primary board passing mark sheet.',
      },
      {
        step: 2,
        title: 'Complete Parallel DGCA Ground Prep',
        summary: 'Save 4–6 months by starting Navigation, Meteorology & Air Regulations foundation alongside NIOS Maths & Physics prep at AOT.',
      },
      {
        step: 3,
        title: 'Apply for DGCA Computer Number Post-BVC',
        summary: 'Submit both primary Class XII and NIOS verified mark sheets during board verification certificate (BVC) filing on Pariksha.',
      },
    ],
    faqs: [
      {
        question: 'How long does NIOS Maths and Physics take for Non-PCM students?',
        answer:
          'With structured On-Demand Examination scheduling and AOT guidance, motivated students usually complete NIOS Physics and Mathematics within 2 to 4 months.',
      },
    ],
  },
  {
    slug: 'flight-simulator-training-cpl',
    path: '/pilot-guide/flight-simulator-training-cpl',
    title: '30-Hour Flight Simulator Orientation in DGCA Ground School',
    metaTitle: '30 Hrs Simulator in Ground School | Aviators Of Tomorrow',
    metaDescription:
      'Discover how AOT integrates 30 hours of flight simulator training alongside 6 DGCA theory subjects to bridge classroom knowledge & cockpit flying.',
    directAnswer:
      'Aviators Of Tomorrow integrates 30 hours of cockpit simulator sessions directly into its 6-subject DGCA CPL ground program, letting students practice radio navigation intercepts, ILS approaches, checklist flows, and basic instrument scans before stepping into flight school aircraft.',
    keySteps: [
      {
        step: 1,
        title: 'Turn Navigation Theory Into Cockpit Action',
        summary: 'Practice VOR/DME radials, ADF tracking, holding patterns, and crosswind drift fixes visually after Navigation lectures.',
      },
      {
        step: 2,
        title: 'Sync RTR(A) Radio Calls Under Load',
        summary: 'Combine live ATC phraseology with active simulator departures, clearances, and missed-approach vectors.',
      },
      {
        step: 3,
        title: 'Reduce Extra Dual Hours in Flying School',
        summary: 'Early checklist discipline and instrument cross-checking save costly dual-instruction aircraft hours when training begins.',
      },
    ],
    faqs: [
      {
        question: 'Are the 30 hours of simulator sessions included in the ₹2,90,000 CPL fee?',
        answer:
          'Yes. Thirty hours of simulator orientation are bundled directly inside our flagship 6-subject DGCA CPL ground school fee (before applicable taxes).',
      },
    ],
  },
]

export const CITY_HUBS: CityHubPage[] = [
  {
    slug: 'pilot-training-in-delhi',
    path: '/pilot-training-in-delhi',
    city: 'Delhi NCR',
    state: 'Delhi',
    title: 'DGCA Pilot Ground Classes in Delhi NCR (Dwarka Sec 7)',
    metaTitle: 'DGCA Pilot Classes in Delhi NCR | Aviators Of Tomorrow',
    metaDescription:
      'Flagship Dwarka Sec 7 center for all 6 DGCA CPL subjects, 30 hrs simulator & Cadet Prep. ₹2,90,000 fee + up to ₹70,000 Class XII waiver.',
    directAnswer:
      'Aviators Of Tomorrow operates its flagship classroom ground school at D-406, Ramphal Chowk, Sector 7 Dwarka, New Delhi alongside live interactive online batches, providing 10-student micro batch Airline Captain mentorship, 30 hours simulator training, and a 98%+ success track.',
    batchModes: [
      'Offline Classroom (Dwarka Sec 7, Delhi)',
      'Live Interactive Online',
      'Hybrid Weekend Mentorship',
    ],
    faqs: [
      {
        question: 'Does Aviators Of Tomorrow have an offline center in Delhi?',
        answer:
          'Yes, our flagship classroom center is at D-406, Ramphal Chowk, Sector 7 Dwarka, New Delhi 110077 with weekday and weekend batches led by Airline Captains.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-mumbai',
    path: '/pilot-training-in-mumbai',
    city: 'Mumbai & Pune',
    state: 'Maharashtra',
    title: 'DGCA Pilot Ground Classes in Mumbai & Pune (Live Online)',
    metaTitle: 'DGCA Pilot Classes Mumbai & Pune | Aviators Of Tomorrow',
    metaDescription:
      'Clear all 6 DGCA CPL subjects & IndiGo/Air India Cadet Prep from Mumbai or Pune via 10-student live interactive Captain-led classes.',
    directAnswer:
      'Aspirants across Mumbai, Pune, and Maharashtra join Aviators Of Tomorrow via 10-student live two-way interactive ground classes covering all 6 DGCA subjects, CBT mock portals, and Class XII scholarships (₹40,000–₹70,000 off ₹2,90,000) without relocating.',
    batchModes: ['Live Interactive Online (2-Way Audio/Video)', 'Mock Test CBT Portal', '1-on-1 Captain Doubt Sessions'],
    faqs: [
      {
        question: 'Can Mumbai & Pune students attend live classes before relocating for flying?',
        answer:
          'Yes, you can complete all 6 DGCA exams and Class 1 medical prep from home in Mumbai or Pune before joining a flying school.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-bangalore',
    path: '/pilot-training-in-bangalore',
    city: 'Bangalore & Hyderabad',
    state: 'Karnataka / Telangana',
    title: 'DGCA Pilot Ground Classes in Bangalore & Hyderabad',
    metaTitle: 'Pilot Classes Bangalore, Hyderabad | Aviators Of Tomorrow',
    metaDescription:
      'Live 6-subject DGCA CPL Ground School & Airline Cadet Pilot Prep for Bangalore and Hyderabad with 10-student micro batches.',
    directAnswer:
      'Students and working professionals in Bangalore and Hyderabad prepare for DGCA CPL exams, ADAPT/CUT-E cadet screenings, and Class 1 medicals with Aviators Of Tomorrow 10-student live online cohorts and Dwarka hybrid simulator immersion.',
    batchModes: ['Live Online Weekday/Evening Batches', 'Cadet Aptitude Prep', 'DGCA CBT Practice Portal'],
    faqs: [
      {
        question: 'Are evening batches available for college students and working professionals in Bangalore?',
        answer:
          'Yes, flexible batch slots allow engineering, B.Sc., and working candidates in Bangalore and Hyderabad to clear DGCA papers smoothly.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-jaipur',
    path: '/pilot-training-in-jaipur',
    city: 'Jaipur & Rajasthan',
    state: 'Rajasthan',
    title: 'DGCA Pilot Ground Classes in Jaipur & Rajasthan',
    metaTitle: 'DGCA Pilot Classes in Jaipur | Aviators Of Tomorrow',
    metaDescription:
      'Prepare for all 6 DGCA CPL subjects and Cadet Pilot selection from Jaipur via live Captain-led 10-student batches & Dwarka hybrid access.',
    directAnswer:
      'Pilot aspirants from Jaipur, Udaipur, and across Rajasthan access structured DGCA Navigation, Meteorology, Air Regulations, Technical, RTR(A), and Cadet Interview coaching through Aviators Of Tomorrow live online and Delhi Dwarka hybrid tracks.',
    batchModes: ['Live Online Batches', 'Hybrid Dwarka Delhi Access', 'Full Question Bank Access'],
    faqs: [
      {
        question: 'Do Jaipur students receive physical/digital study material and mock tests?',
        answer:
          'Yes, all enrolled students receive structured subject notes, summary question banks, and unlimited CBT mock exams.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-chandigarh',
    path: '/pilot-training-in-chandigarh',
    city: 'Chandigarh & Punjab',
    state: 'Chandigarh / Punjab / Haryana',
    title: 'DGCA Pilot Ground Classes in Chandigarh & Punjab',
    metaTitle: 'DGCA Pilot Classes in Chandigarh | Aviators Of Tomorrow',
    metaDescription:
      'Join 10-student DGCA CPL ground classes, RTR(A) & IndiGo Cadet Prep from Chandigarh, Mohali & Punjab via Live Online or Delhi hybrid.',
    directAnswer:
      'Students from Chandigarh, Mohali, Panchkula, and Punjab train for all 6 DGCA CPL subjects, RTR(A), and airline cadet selection with active Commercial Airline Captains through two-way live batches and easy weekend Dwarka simulator sessions.',
    batchModes: ['Live Interactive Online', 'Hybrid Delhi Weekend Simulator', 'ADAPT & CUT-E Readiness'],
    faqs: [
      {
        question: 'Can Chandigarh and Punjab aspirants complete Class XII Scholarship verification online?',
        answer:
          'Yes. Submit your Class XII mark sheet digitally via our admissions desk to unlock immediate ₹40,000–₹70,000 fee waivers on the ₹2,90,000 6-subject CPL programme.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-chennai',
    path: '/pilot-training-in-chennai',
    city: 'Chennai & Tamil Nadu',
    state: 'Tamil Nadu',
    title: 'DGCA Pilot Ground Classes in Chennai & Tamil Nadu',
    metaTitle: 'DGCA Pilot Classes in Chennai | Aviators Of Tomorrow',
    metaDescription:
      'Crack DGCA Navigation, Met, Regs, Tech & RTR(A) from Chennai with Airline Captains, CBT mocks & ₹40,000–₹70,000 Class XII scholarship.',
    directAnswer:
      'Aviation aspirants across Chennai, Coimbatore, and Tamil Nadu clear all 6 DGCA ground theory papers and airline cadet aptitude tests via Aviators Of Tomorrow interactive Captain-led batches before commencing domestic or overseas flying hours.',
    batchModes: ['Pan-India Live Interactive Online', 'Weekly DGCA CBT Mocks', 'Foreign CPL Conversion Prep'],
    faqs: [
      {
        question: 'Does Chennai online ground training cover RTR(A) practical transmission?',
        answer:
          'Yes, all batches include live Part 1 ATC radio telephony phraseology drills and Part 2 viva boards before WPC Ministry center exams in Chennai or Delhi.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-hyderabad',
    path: '/pilot-training-in-hyderabad',
    city: 'Hyderabad & Telangana',
    state: 'Telangana',
    title: 'DGCA Pilot Ground Classes in Hyderabad & Telangana',
    metaTitle: 'DGCA Pilot Classes Hyderabad | Aviators Of Tomorrow',
    metaDescription:
      'Clear all 6 DGCA CPL subjects, RTR(A) & Airline Cadet Prep from Hyderabad via 10-student live interactive batches & Delhi hybrid.',
    directAnswer:
      'Aspirants from Hyderabad, Secunderabad, and Telangana train with Aviators Of Tomorrow Airline Captains across all 6 DGCA CPL subjects and RTR(A) through two-way 10-student interactive online batches and short Dwarka simulator bootcamps before joining domestic or overseas flight schools.',
    batchModes: ['Live 10-Student Batches', 'Hybrid Dwarka Simulator Option', 'IndiGo & Air India Cadet Prep'],
    faqs: [
      {
        question: 'Are Hyderabad Pariksha exam center timings aligned with AOT mock tests?',
        answer:
          'Yes. Our timed CBT mock test drills mirror Pariksha center pacing across Hyderabad, Bengaluru, and Delhi exam cycles.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-pune',
    path: '/pilot-training-in-pune',
    city: 'Pune & Western Maharashtra',
    state: 'Maharashtra',
    title: 'DGCA Pilot Ground Classes in Pune & Maharashtra',
    metaTitle: 'DGCA Pilot Classes in Pune | Aviators Of Tomorrow',
    metaDescription:
      'Join Captain-led 10-student DGCA CPL batches & IndiGo/Air India Cadet Prep from Pune with ₹40,000–₹70,000 Class XII scholarship waivers.',
    directAnswer:
      'Students from Pune and nearby Maharashtra flying hubs complete Navigation, Meteorology, Air Regulations, Technical Papers, and ADAPT/CUT-E selection prep through Aviators Of Tomorrow live Captain-taught batches with immediate ₹40,000–₹70,000 Class XII scholarships.',
    batchModes: ['Two-Way Live Online', 'Daily 4-Hr Structured Modules', '1-on-1 Doubt Clearing'],
    faqs: [
      {
        question: 'Can Pune engineering students attend evening or flexible DGCA batches?',
        answer:
          'Yes, our academic team schedules morning/evening micro-batch options and NIOS/PCM roadmap support tailored for college students.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-ahmedabad',
    path: '/pilot-training-in-ahmedabad',
    city: 'Ahmedabad & Gujarat',
    state: 'Gujarat',
    title: 'DGCA Pilot Ground Classes in Ahmedabad & Gujarat',
    metaTitle: 'DGCA Pilot Classes Ahmedabad | Aviators Of Tomorrow',
    metaDescription:
      'Complete 6 DGCA CPL subjects, RTR(A) & Foreign CPL conversion prep from Ahmedabad, Surat & Vadodara with 98%+ success track faculty.',
    directAnswer:
      'Pilot candidates across Ahmedabad, Vadodara, Surat, and Rajkot study under Commercial Airline Captains in capped 10-student micro batches covering all 6 DGCA subjects, RTR(A), and Foreign CPL conversion with live interactive classes and Dwarka simulator integration.',
    batchModes: ['Live Interactive Batches', 'Weekly DGCA CBT Mocks', 'Foreign CPL Conversion Prep'],
    faqs: [
      {
        question: 'Does Aviators Of Tomorrow assist Gujarat students with DGCA Computer Number & medical booking?',
        answer:
          'Yes, our admissions desk guides students step-by-step on Pariksha Computer Number documentation, BVC verification, and Class 2/Class 1 medicals.',
      },
    ],
  },
  {
    slug: 'dgca-ground-classes-in-dwarka-delhi',
    path: '/dgca-ground-classes-in-dwarka-delhi',
    city: 'Dwarka Sector 7, 6, 9, 10, 12 & Dwarka Mor',
    state: 'New Delhi',
    title: 'DGCA Ground Classes in Dwarka Sector 7, Delhi',
    metaTitle: 'DGCA Ground Classes in Dwarka Sector 7 | Aviators Of Tomorrow',
    metaDescription:
      'Join 10-student DGCA CPL ground classes at D-406, Ramphal Chowk, Sector 7 Dwarka — serving Sector 6, 9, 10, 12 & Dwarka Mor with 30 hrs simulator.',
    directAnswer:
      'Located at D-406, Ramphal Chowk, Sector 7 Dwarka, Aviators Of Tomorrow is the flagship offline DGCA ground school for students across Dwarka Sector 6, 7, 9, 10, 12, and Dwarka Mor — offering 10-student micro batches, 30 hours of simulator training, and immediate Class XII scholarships.',
    batchModes: ['Dwarka Sec 7 Flagship Campus', '30 Hrs Glass-Cockpit Sim', '10-Student Micro Batches'],
    faqs: [
      {
        question: 'How close is AOT Dwarka Sector 7 to Sector 9, Sector 10, Sector 12 & Dwarka Mor?',
        answer:
          'Our Ramphal Chowk, Sector 7 Dwarka campus is 5–10 minutes from Dwarka Sector 9 Metro, Sector 10 Metro, Sector 6, Sector 12, and Dwarka Mor via Blue Line and e-rickshaw connectivity.',
      },
      {
        question: 'Are PG accommodations available near Dwarka Sector 7 for outstation pilot students?',
        answer:
          'Yes. Our admissions desk assists outstation students with verified PG and hostel options within walking distance of Ramphal Chowk and Sector 7/9 Dwarka.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-palam-mahavir-enclave',
    path: '/pilot-training-in-palam-mahavir-enclave',
    city: 'Palam, Mahavir Enclave, Dashrathpuri & Rajapuri',
    state: 'New Delhi',
    title: 'Pilot Training & DGCA Classes near Palam, Mahavir Enclave & Dashrathpuri',
    metaTitle: 'Pilot Training near Palam & Mahavir Enclave | AOT Dwarka',
    metaDescription:
      'DGCA CPL Ground Classes & Airline Prep 5 minutes from Palam, Mahavir Enclave, Dashrathpuri & Rajapuri at AOT Ramphal Chowk, Sector 7 Dwarka.',
    directAnswer:
      'Aspirants from Palam, Mahavir Enclave, Dashrathpuri, and Rajapuri reach our Ramphal Chowk, Sector 7 Dwarka campus in under 10 minutes via Palam/Dashrathpuri Metro (Magenta Line) for 10-student DGCA ground classes and 30-hour simulator orientation.',
    batchModes: ['10 Min From Palam & Dashrathpuri', 'All 6 DGCA Subjects', 'Class XII Waivers'],
    faqs: [
      {
        question: 'How can students from Palam, Mahavir Enclave & Rajapuri commute to AOT Dwarka?',
        answer:
          'Students from Palam, Mahavir Enclave, Dashrathpuri, and Rajapuri can reach D-406, Ramphal Chowk, Sector 7 Dwarka in 5–10 minutes by Metro or direct road via Palam-Dabri Marg.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-janakpuri',
    path: '/pilot-training-in-janakpuri',
    city: 'Janakpuri, Dabri & West Delhi',
    state: 'New Delhi',
    title: 'DGCA Pilot Ground Classes near Janakpuri & Dabri, Delhi',
    metaTitle: 'Pilot Training near Janakpuri & Dabri | Aviators Of Tomorrow',
    metaDescription:
      'Master DGCA Navigation, Meteorology, Air Regulations & RTR(A) near Janakpuri & Dabri in 10-student Captain-led batches at AOT Dwarka.',
    directAnswer:
      'Students from Janakpuri, Dabri, Uttam Nagar, and West Delhi join Aviators Of Tomorrow at nearby Ramphal Chowk, Sector 7 Dwarka for Captain-led 10-student DGCA CPL ground classes, weekly CBT mocks, and 30 hours of simulator training.',
    batchModes: ['Direct Blue Line / Dabri Access', 'Captain-Led Theory', 'Weekly Pariksha Mocks'],
    faqs: [
      {
        question: 'Do Janakpuri and Dabri students get both offline and online hybrid flexibility?',
        answer:
          'Yes. Students from Janakpuri and Dabri attend our Sector 7 Dwarka offline classes and can switch seamlessly to Live Interactive Online revision whenever needed.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-gurgaon',
    path: '/pilot-training-in-gurgaon',
    city: 'Gurgaon & Kapashera Border',
    state: 'Haryana / Delhi NCR',
    title: 'DGCA Pilot Ground Classes near Kapashera Border & Gurgaon',
    metaTitle: 'Pilot Training in Gurgaon & Kapashera | Aviators Of Tomorrow',
    metaDescription:
      'Commercial Pilot License (CPL) DGCA ground classes & Airline Prep for Gurgaon and Kapashera Border aspirants — 15 mins from Dwarka Sec 7.',
    directAnswer:
      'Pilot aspirants from Gurgaon, Kapashera Border, CyberCity, and NH-48 train with Aviators Of Tomorrow Airline Captains via our Sector 7 Dwarka campus (15–20 minutes via Dwarka Expressway / Kapashera) or Live Interactive Online batches.',
    batchModes: ['Dwarka Expressway Access', 'Airline Cadet & CPL Prep', '30 Hrs Simulator Included'],
    faqs: [
      {
        question: 'How convenient is AOT Dwarka for Gurgaon & Kapashera Border students?',
        answer:
          'Our Sector 7 Dwarka center is directly connected via Kapashera Border and Dwarka Expressway, making daily offline classes and weekend simulator sessions easy from Gurgaon.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-noida',
    path: '/pilot-training-in-noida',
    city: 'Noida & East NCR',
    state: 'Uttar Pradesh / Delhi NCR',
    title: 'DGCA Pilot Ground Classes for Noida & East NCR',
    metaTitle: 'Pilot Training in Noida & East NCR | Aviators Of Tomorrow',
    metaDescription:
      'Join 10-student DGCA CPL ground school & Airline Preparation Classes from Noida via Blue Line Metro to Dwarka or Live Interactive Online.',
    directAnswer:
      'Aspirants from Noida, Greater Noida, and East NCR prepare for all 6 DGCA CPL subjects, RTR(A), and Airline Cadet assessments through Aviators Of Tomorrow Live Interactive 10-student cohorts and direct Blue Line Metro access to Dwarka.',
    batchModes: ['Direct Blue Line Metro', 'Live Interactive 10-Student Batch', 'Class XII Scholarships'],
    faqs: [
      {
        question: 'Can Noida students attend weekend simulator sessions at Dwarka Sector 7?',
        answer:
          'Yes. Noida students can attend live online theory classes on weekdays and complete hands-on simulator orientation at our Sector 7 Dwarka center via direct Blue Line Metro.',
      },
    ],
  },
  {
    slug: 'pilot-training-in-kolkata',
    path: '/pilot-training-in-kolkata',
    city: 'Kolkata & East India',
    state: 'West Bengal',
    title: 'DGCA Pilot Ground Classes in Kolkata & East India',
    metaTitle: 'DGCA Pilot Classes in Kolkata | Aviators Of Tomorrow',
    metaDescription:
      'Prepare for 6 DGCA CPL subjects, RTR(A) & Airline Cadet Aptitude from Kolkata with Airline Captains & immediate Class XII scholarship.',
    directAnswer:
      'Aspirants from Kolkata, Siliguri, Bhubaneswar, and across East India clear DGCA Navigation, Meteorology, Air Regulations, Technical, RTR(A), and ADAPT/CUT-E screening through Aviators Of Tomorrow 10-student interactive batches and Dwarka hybrid immersion.',
    batchModes: ['Live Captain Instruction', 'Pariksha CBT Mock Portal', 'Class XII Waiver Available'],
    faqs: [
      {
        question: 'Does AOT help Kolkata aspirants qualify if they have 12th Commerce or Arts?',
        answer:
          'Yes. Our counseling desk assists Non-PCM students with NIOS Physics and Mathematics On-Demand Exams alongside DGCA ground fundamentals.',
      },
    ],
  },
]

export const HOMEPAGE_FAQS: FaqEntry[] = [
  {
    question: 'Can I become a commercial pilot without Maths and Physics in 12th in India?',
    answer:
      'Yes. Students from Commerce or Arts streams can clear Class 12th Physics and Mathematics through the National Institute of Open Schooling (NIOS) On-Demand Examination while preparing for their DGCA ground classes at Aviators Of Tomorrow.',
  },
  {
    question: 'What is the passing score for DGCA CPL exams?',
    answer:
      'The passing mark for DGCA CPL theory examinations is 70% in each subject (Air Navigation, Meteorology, Air Regulations, and Technical General/Specific).',
  },
  {
    question: 'What is the fee and Class XII scholarship structure at Aviators Of Tomorrow?',
    answer:
      'Aviators Of Tomorrow is an independent DGCA ground-school and simulator preparation academy (separate from FTO flying fees of ₹45–55 Lakhs for 200 flying hours). Our flagship 6-subject DGCA CPL Ground School + 30 hours simulator training has a base fee of ₹2,90,000 (before taxes). Class XII scores immediately unlock ₹40,000–₹70,000 discounts in the form of scholarships at admission (net fee from ₹2,20,000), and scoring 90%+ in DGCA papers qualifies candidates for Stage 3 100% flight-training sponsorship.',
  },
  {
    question: 'How long does DGCA Ground School take at Aviators Of Tomorrow?',
    answer:
      'Our structured 6-subject DGCA CPL Ground School takes 6 to 8 months in focused 10-student micro batches led by Airline Captains with 35+ years experience and a 98%+ success track, including 30 hours of simulator orientation.',
  },
]

export function getProgramBySlug(slug: string): AviationProgram | undefined {
  return CORE_PROGRAMS.find((program) => program.slug === slug)
}

export function getGuideBySlug(slug: string): PilotGuidePage | undefined {
  return PILOT_GUIDES.find((guide) => guide.slug === slug)
}

export function getCityBySlug(slug: string): CityHubPage | undefined {
  return CITY_HUBS.find((city) => city.slug === slug)
}

export function getInstructorById(id: string): FacultyProfile | undefined {
  return FACULTY_PROFILES.find((member) => member.id === id)
}
