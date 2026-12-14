'use client'

import { CalendarCheck2, Loader2, PhoneCall, Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { FlatInput } from '@/components/ui/FlatInput'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { SITE_CONFIG } from '@/lib/constants/site'

/**
 * PixelSquad-inspired Pre-Footer High-Contrast Banner paired with
 * live Supabase lead submission + preserved Gold CTA hover shimmer.
 */
export function PreFooterBanner() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [program, setProgram] = useState('DGCA CPL Ground Classes')
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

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
          source: 'prefooter_demo_form',
        }),
      })
      const json = (await res.json()) as { error?: string }
      if (!res.ok) {
        setFeedback({
          ok: false,
          msg: json.error || 'Please enter a valid name and 10-digit WhatsApp number.',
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
        msg: 'Network issue. Call +91 93106 70588 directly.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="book-demo" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-cockpit-navy via-cockpit-deep to-aviation-sky p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-amber-300 backdrop-blur-md">
                <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Ready to Start Your Cockpit Journey?
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-slate-100">
                Book a Free Demo Class at our Sector 7 Dwarka Center or Live Online batch, and
                check your Class XII Scholarship eligibility immediately.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <PhoneCall className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-3.5 rounded-2xl border border-white/15 bg-slate-950/60 p-5 backdrop-blur-xl sm:p-6 lg:col-span-6"
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <FlatInput
                  label="Student Full Name"
                  placeholder="Enter your name"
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

              <div className="space-y-1.5">
                <label
                  htmlFor="demo-program-select"
                  className="block text-sm font-semibold text-slate-100"
                >
                  Interested Program
                </label>
                <select
                  id="demo-program-select"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-slate-600 bg-slate-900/90 px-4 text-sm font-semibold text-white focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="DGCA CPL Ground Classes">
                    DGCA CPL Ground Classes (All 6 Subjects + 30h Sim)
                  </option>
                  <option value="IndiGo Cadet Pilot Programme">
                    IndiGo Cadet Pilot Programme Prep
                  </option>
                  <option value="Air India & Akasa CPP Prep">
                    Air India &amp; Akasa Cadet Prep
                  </option>
                  <option value="RTR(A) Radio Telephony">
                    RTR(A) Radio Telephony
                  </option>
                  <option value="Foreign CPL Conversion">Foreign CPL Conversion</option>
                </select>
              </div>

              {feedback ? (
                <p
                  role={feedback.ok ? 'status' : 'alert'}
                  className={`text-xs font-bold ${
                    feedback.ok ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {feedback.msg}
                </p>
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
                    <span>Booking Demo...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Book Free Demo Class</span>
                  </>
                )}
              </GoldCtaButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
