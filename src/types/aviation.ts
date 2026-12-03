export type EducationLevel =
  | '10th'
  | '12th_PCM'
  | '12th_Non_PCM'
  | 'Graduate'
  | 'CPL_Holder'
  | 'Other'

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'demo_scheduled'
  | 'enrolled'
  | 'closed'

export type ProgramCategory =
  | 'dgca_ground'
  | 'airline_cadet'
  | 'conversion'
  | 'guidance'

export interface SyllabusModule {
  code: string
  title: string
  topics: string[]
  hours?: string
}

export interface FaqEntry {
  question: string
  answer: string
}

export interface StudentReview {
  id: string
  name: string
  initials: string
  role: string
  programTag: string
  date: string
  rating: number
  quote: string
  avatarTone: 'sky' | 'amber' | 'emerald' | 'indigo'
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface FacultyProfile {
  id: string
  name: string
  role: string
  credentials: string
  flightHours: string
  airlineExperience: string
  specialties: string[]
  bio: string
}

export interface AviationProgram {
  slug: string
  path: string
  category: ProgramCategory
  title: string
  shortTitle: string
  metaTitle: string
  metaDescription: string
  tagline: string
  directAnswer: string
  duration: string
  mode: string
  nextBatch: string
  examTarget: string
  passingMark: string
  highlights: string[]
  modules: SyllabusModule[]
  faqs: FaqEntry[]
  leadInstructorId: string
}

export interface PilotGuidePage {
  slug: string
  path: string
  title: string
  metaTitle: string
  metaDescription: string
  directAnswer: string
  keySteps: { step: number; title: string; summary: string }[]
  faqs: FaqEntry[]
}

export interface CityHubPage {
  slug: string
  path: string
  city: string
  state: string
  title: string
  metaTitle: string
  metaDescription: string
  directAnswer: string
  batchModes: string[]
  faqs: FaqEntry[]
}

export interface LeadInsertInput {
  full_name: string
  whatsapp_number: string
  email?: string | null
  education_level?: EducationLevel | null
  interested_program: string
  source?: string
  utm_source?: string | null
  utm_campaign?: string | null
  notes?: string | null
  metadata?: Record<string, unknown>
}

export interface MockTestInsertInput {
  lead_id?: string | null
  subject: string
  score: number
  total_questions: number
  answers?: Array<{ questionId: string; selectedIndex: number; isCorrect: boolean }>
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          full_name: string
          whatsapp_number: string
          email: string | null
          education_level: EducationLevel | null
          interested_program: string
          source: string
          utm_source: string | null
          utm_campaign: string | null
          notes: string | null
          metadata: Json
          status: LeadStatus
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name: string
          whatsapp_number: string
          email?: string | null
          education_level?: EducationLevel | null
          interested_program: string
          source?: string
          utm_source?: string | null
          utm_campaign?: string | null
          notes?: string | null
          metadata?: Json
          status?: LeadStatus
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string
          whatsapp_number?: string
          email?: string | null
          education_level?: EducationLevel | null
          interested_program?: string
          source?: string
          utm_source?: string | null
          utm_campaign?: string | null
          notes?: string | null
          metadata?: Json
          status?: LeadStatus
        }
        Relationships: []
      }
      mock_tests: {
        Row: {
          id: string
          created_at: string
          lead_id: string | null
          subject: string
          score: number
          total_questions: number
          percentage: number
          answers: Json
        }
        Insert: {
          id?: string
          created_at?: string
          lead_id?: string | null
          subject: string
          score: number
          total_questions: number
          answers?: Json
        }
        Update: {
          id?: string
          created_at?: string
          lead_id?: string | null
          subject?: string
          score?: number
          total_questions?: number
          answers?: Json
        }
        Relationships: []
      }
      programs: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          slug: string
          category: ProgramCategory
          title: string
          short_title: string
          tagline: string
          direct_answer: string
          duration: string
          mode: string
          next_batch_date: string
          fee_inr: number | null
          highlights: Json
          modules: Json
          is_published: boolean
          sort_order: number
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          slug: string
          category: ProgramCategory
          title: string
          short_title: string
          tagline: string
          direct_answer: string
          duration: string
          mode?: string
          next_batch_date: string
          fee_inr?: number | null
          highlights?: Json
          modules?: Json
          is_published?: boolean
          sort_order?: number
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          slug?: string
          category?: ProgramCategory
          title?: string
          short_title?: string
          tagline?: string
          direct_answer?: string
          duration?: string
          mode?: string
          next_batch_date?: string
          fee_inr?: number | null
          highlights?: Json
          modules?: Json
          is_published?: boolean
          sort_order?: number
        }
        Relationships: []
      }
      batches: {
        Row: {
          id: string
          created_at: string
          program_slug: string
          batch_name: string
          start_date: string
          mode: 'Online Live' | 'Offline Delhi' | 'Hybrid'
          seats_total: number
          seats_remaining: number
          is_active: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          program_slug: string
          batch_name: string
          start_date: string
          mode: 'Online Live' | 'Offline Delhi' | 'Hybrid'
          seats_total?: number
          seats_remaining?: number
          is_active?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          program_slug?: string
          batch_name?: string
          start_date?: string
          mode?: 'Online Live' | 'Offline Delhi' | 'Hybrid'
          seats_total?: number
          seats_remaining?: number
          is_active?: boolean
        }
        Relationships: []
      }
      faqs: {
        Row: {
          id: string
          created_at: string
          page_slug: string
          question: string
          answer: string
          sort_order: number
          is_published: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          page_slug?: string
          question: string
          answer: string
          sort_order?: number
          is_published?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          page_slug?: string
          question?: string
          answer?: string
          sort_order?: number
          is_published?: boolean
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
