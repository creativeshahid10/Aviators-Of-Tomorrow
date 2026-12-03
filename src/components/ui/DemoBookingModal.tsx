'use client'

import { CalendarCheck2, CheckCircle2, Loader2, Send, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { FlatInput } from '@/components/ui/FlatInput'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildWhatsAppLink } from '@/lib/utils'

const OPEN_DEMO_EVENT = 'aot:open-demo-modal'

/** Opens the global Book Free Demo & Scholarship modal from any CTA button. */
export function openDemoBookingModal(program?: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_DEMO_EVENT, { detail: { program } }))
  }
}

/**
 * Blurred-backdrop modal dialog for instant Free Demo Class & Scholarship booking
 * without scrolling away from the current viewport.
 */
export function DemoBookingModal() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [program, setProgram] = useState('DGCA CPL Ground Classes')
  const [mode, setMode] = useState<'Dwarka Center (Offline)' | 'Pan-India Live Online'>(
    'Dwarka Center (Offline)'
  )
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  useEffect(() => {
    const onOpen = (event: Event) => {
      const custom = event as CustomEvent<{ program?: string }>
      if (custom.detail?.program) {
        setProgram(custom.detail.program)
      }
      setFeedback(null)
      setOpen(true)
    }

    window.addEventListener(OPEN_DEMO_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_DEMO_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: name,
          whatsapp_number: whatsapp,
          interested_program: program,
          source: 'demo_booking_modal',
          metadata: { preferred_mode: mode },
        }),
      })

      const json = (await res.json()) as { error?: string }
      if (!res.ok) {
        setFeedback({
          ok: false,
          msg: json.error || 'Please enter a valid name and 10-digit WhatsApp number.',
        })
      } else {
        setFeedback({
          ok: true,
          msg: 'Demo seat reserved! Our Dwarka flight counselor team will send batch & scholarship details on WhatsApp.',
        })
        setName('')
        setWhatsapp('')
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

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false)
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close demo booking form"
          className="absolute right-4 top-4 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="pr-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-900">
            <CalendarCheck2 className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            Next Batch: {SITE_CONFIG.nextBatchRule} • 10 Students/Batch
          </span>
          <h2
            id="demo-modal-title"
            className="mt-3 text-2xl font-black tracking-tight text-cockpit-navy"
          >
            Book Your Free Demo Class
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            Attend a live Airline Captain session &amp; check your Class XII scholarship (up to
            ₹70,000 off on ₹2,90,000 base fee).
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <FlatInput
            surface="light"
            label="Student Full Name"
            placeholder="e.g. Rohit Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <FlatInput
            surface="light"
            label="WhatsApp Number"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            required
          />

          <div className="space-y-1.5">
            <label
              htmlFor="modal-program-select"
              className="block text-sm font-semibold text-slate-900"
            >
              Select Program
            </label>
            <select
              id="modal-program-select"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-cockpit-navy focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="DGCA CPL Ground Classes">
                DGCA CPL Ground Classes (All 6 Subjects + 20h Sim)
              </option>
              <option value="IndiGo Cadet Pilot Programme">
                IndiGo Cadet Pilot Programme Prep
              </option>
              <option value="Air India & Akasa CPP Prep">
                Air India &amp; Akasa Cadet Prep
              </option>
              <option value="WPC RTR(A) Radio Telephony">
                WPC RTR(A) Radio Telephony
              </option>
              <option value="Foreign CPL Conversion">Foreign CPL Conversion</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-slate-900">Preferred Learning Mode</p>
            <div className="grid grid-cols-2 gap-2.5">
              {(['Dwarka Center (Offline)', 'Pan-India Live Online'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`min-h-[48px] rounded-xl border px-3 text-xs font-bold transition-colors ${
                    mode === m
                      ? 'border-cockpit-navy bg-cockpit-navy text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {feedback ? (
            <div
              role={feedback.ok ? 'status' : 'alert'}
              className={`flex items-start gap-2 rounded-xl border p-3 text-xs font-bold ${
                feedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              {feedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              ) : null}
              <span>{feedback.msg}</span>
            </div>
          ) : null}

          <GoldCtaButton
            type="submit"
            size="lg"
            fullWidth
            disabled={submitting}
            className="rounded-full"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Reserving Seat...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Book Free Demo Seat</span>
              </>
            )}
          </GoldCtaButton>

          <div className="flex items-center justify-between pt-1 text-xs text-slate-700">
            <span>{SITE_CONFIG.shortAddress}</span>
            <a
              href={buildWhatsAppLink(
                SITE_CONFIG.phoneE164,
                `Hi AOT, I want to book a Free Demo Class for ${program} (${mode}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 font-bold text-emerald-800 hover:underline"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
