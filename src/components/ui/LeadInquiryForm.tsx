'use client'

import { Loader2, Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { FlatInput } from '@/components/ui/FlatInput'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import type { EducationLevel } from '@/types/aviation'

interface LeadInquiryFormProps {
  defaultProgram?: string
  source?: string
  title?: string
  subtitle?: string
}

const PROGRAM_OPTIONS = [
  'DGCA CPL Ground Classes (All 6 Subjects + 30h Sim)',
  'DGCA Air Navigation',
  'DGCA Aviation Meteorology',
  'DGCA Air Regulations',
  'DGCA Technical General & Specific',
  'RTR(A) Radio Telephony',
  'IndiGo Cadet Pilot Programme',
  'Air India & Akasa CPP Prep',
  'ADAPT / COMPASS / CUT-E Prep',
  'Foreign CPL Conversion',
  'ATPL Ground Classes',
]

/** Reusable Supabase lead-capture card enforcing +91 phone sanitization and AAA contrast. */
export function LeadInquiryForm({
  defaultProgram = PROGRAM_OPTIONS[0],
  source = 'authority_page_inquiry',
  title = 'Request Syllabus & Scholarship Breakdown',
  subtitle = 'Get upcoming batch details, Class XII waiver slab, and counselor callback.',
}: LeadInquiryFormProps) {
  const options = PROGRAM_OPTIONS.includes(defaultProgram)
    ? PROGRAM_OPTIONS
    : [defaultProgram, ...PROGRAM_OPTIONS]

  const router = useRouter()
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [education, setEducation] = useState<EducationLevel>('12th_PCM')
  const [program, setProgram] = useState(options[0])
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: name,
          whatsapp_number: whatsapp,
          education_level: education,
          interested_program: program,
          source,
        }),
      })
      const json = (await response.json()) as { error?: string }
      if (!response.ok) {
        setFeedback({
          ok: false,
          msg: json.error || 'Please enter your name and a valid 10-digit WhatsApp number.',
        })
      } else {
        const params = new URLSearchParams({ program })
        if (name.trim()) params.set('name', name.trim())
        router.push(`/thank-you?${params.toString()}`)
        return
      }
    } catch {
      setFeedback({
        ok: false,
        msg: 'Network error. Please call +91 93106 70588 directly.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl border border-slate-700/70 bg-slate-900/90 p-4 text-white shadow-2xl backdrop-blur-xl sm:p-5"
    >
      <div className="space-y-0.5">
        <h3 className="text-base font-extrabold text-white sm:text-lg">{title}</h3>
        <p className="text-xs leading-snug text-slate-200">{subtitle}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <FlatInput
          label="Student Full Name"
          placeholder="e.g. Kabir Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <FlatInput
          label="WhatsApp Number"
          type="tel"
          inputMode="numeric"
          placeholder="10-digit mobile number"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          required
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="lead-education-level" className="block text-sm font-semibold text-slate-100">
            Academic Background
          </label>
          <select
            id="lead-education-level"
            value={education}
            onChange={(e) => setEducation(e.target.value as EducationLevel)}
            className="min-h-[48px] w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 text-sm font-semibold text-white focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="12th_PCM">12th Completed / Appearing (PCM)</option>
            <option value="12th_Non_PCM">12th Non-PCM (NIOS Pathway)</option>
            <option value="Graduate">Graduate / Working Professional</option>
            <option value="10th">Class 10th / Early Planning</option>
            <option value="CPL_Holder">Foreign CPL Holder (Conversion)</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="lead-program-select" className="block text-sm font-semibold text-slate-100">
            Target Program
          </label>
          <select
            id="lead-program-select"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 text-sm font-semibold text-white focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {feedback ? (
        <p
          role={feedback.ok ? 'status' : 'alert'}
          className={`text-xs font-bold ${feedback.ok ? 'text-emerald-300' : 'text-rose-300'}`}
        >
          {feedback.msg}
        </p>
      ) : null}

      <GoldCtaButton type="submit" fullWidth disabled={submitting} className="rounded-full">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Get Free Counseling Call</span>
          </>
        )}
      </GoldCtaButton>
    </form>
  )
}
