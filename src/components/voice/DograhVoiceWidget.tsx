'use client'

import { Headset, Loader2, Mic, PhoneCall, Send, X } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { FlatInput } from '@/components/ui/FlatInput'
import { GlassCard } from '@/components/ui/GlassCard'
import { GoldCtaButton } from '@/components/ui/GoldCtaButton'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { SITE_CONFIG } from '@/lib/constants/site'
import { buildWhatsAppLink } from '@/lib/utils'

const OPEN_VOICE_EVENT = 'aot:open-voice-agent'

/** Opens the Pilot Voice Counselor widget and optionally pre-fills a question. */
export function openPilotCounselorVoice(question?: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_VOICE_EVENT, { detail: { question } }))
  }
}

function getValidDograhAgentId(): string | null {
  const agentId = process.env.NEXT_PUBLIC_DOGRAH_AGENT_ID?.trim()
  if (!agentId || agentId === 'your-dograh-agent-id') {
    return null
  }
  return agentId
}

/**
 * PixelSquad-inspired bottom-right floating stack (Live Counselor pill + green WhatsApp FAB)
 * with conditional Dograh WebRTC script loading and fallback lead capture drawer.
 */
export default function DograhVoiceWidget() {
  const router = useRouter()
  const agentId = getValidDograhAgentId()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  )

  useEffect(() => {
    if (!agentId) return

    const script = document.createElement('script')
    script.src = 'https://app.dograh.com/widget/v1.js'
    script.async = true
    script.dataset.agentId = agentId
    document.body.appendChild(script)

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [agentId])

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const custom = event as CustomEvent<{ question?: string }>
      if (custom.detail?.question) {
        setSelectedQuestion(custom.detail.question)
      }

      const dograhWin = window as unknown as {
        DograhWidget?: { open?: () => void }
      }
      if (agentId && dograhWin.DograhWidget?.open) {
        dograhWin.DograhWidget.open()
        return
      }
      setDrawerOpen(true)
    }

    window.addEventListener(OPEN_VOICE_EVENT, handleOpen)
    return () => window.removeEventListener(OPEN_VOICE_EVENT, handleOpen)
  }, [agentId])

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  async function handleQuickRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: name,
          whatsapp_number: whatsapp,
          interested_program: '1-on-1 Pilot Counseling',
          source: 'voice_counselor_widget',
          metadata: selectedQuestion ? { question: selectedQuestion } : {},
        }),
      })

      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        setFeedback({
          type: 'error',
          text: data.error || 'Please enter a valid name and 10-digit WhatsApp number.',
        })
      } else {
        const params = new URLSearchParams({
          name: name.trim(),
          program: '1-on-1 Pilot Counseling',
          source: 'voice_counselor_widget',
        })
        setName('')
        setWhatsapp('')
        setDrawerOpen(false)
        router.push(`/thank-you?${params.toString()}`)
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Network error. Call +91 93106 70588 directly.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const whatsappUrl = buildWhatsAppLink(
    SITE_CONFIG.phoneE164,
    selectedQuestion
      ? `Hi Capt. Siya, my question: ${selectedQuestion}`
      : 'Hi Capt. Siya, I need guidance on DGCA Ground Classes & 2027 Scholarship.'
  )

  return (
    <>
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        <button
          type="button"
          onClick={() => openPilotCounselorVoice()}
          aria-label="Talk to Capt. Siya Live"
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/25 bg-gradient-to-r from-cockpit-navy via-cockpit-deep to-aviation-sky py-1.5 pl-2 pr-4 text-left text-white shadow-2xl transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-amber-300/70">
            <Image
              src="/images/capt-siya.webp"
              alt="Capt. Siya Pilot Counselor"
              width={36}
              height={36}
              className="h-full w-full object-cover object-top"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-slate-950 bg-emerald-400"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
              <span>Talk to Capt. Siya</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-200">
              <Mic className="h-3 w-3" aria-hidden="true" />
              <span>Live Counselor</span>
            </span>
          </span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Aviators Of Tomorrow"
          className="hidden h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-white/80 bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#1EBE5D] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 md:inline-flex"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      </div>

      {drawerOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="voice-counselor-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDrawerOpen(false)
          }}
        >
          <GlassCard className="relative w-full max-w-md border-sky-400/40 bg-slate-950/95">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close Pilot Counselor panel"
              className="absolute right-3 top-3 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-3 pr-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/40 bg-sky-500/15 text-sky-300">
                <Headset className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 id="voice-counselor-title" className="text-lg font-extrabold text-white">
                  Capt. Siya • Pilot Counseling Desk
                </h2>
                <p className="text-xs font-medium text-emerald-300">
                  {agentId
                    ? 'AI Voice Engine Connected • English & Hinglish'
                    : 'Direct Dwarka Counseling Desk • Instant Callback'}
                </p>
              </div>
            </div>

            {selectedQuestion ? (
              <div className="mt-4 rounded-xl border border-sky-400/40 bg-sky-500/15 px-3.5 py-2.5 text-xs text-sky-100">
                <span className="font-bold text-amber-300">Selected Topic:</span>{' '}
                {selectedQuestion}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                Get instant guidance on DGCA 6-subject batches, ₹2,90,000 fee + Class XII
                scholarships, NIOS Non-PCM eligibility, and IndiGo / Air India / Akasa prep.
              </p>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneE164}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-3 text-sm font-bold text-white transition-colors hover:border-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <PhoneCall className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Call +91 93106</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-3 text-sm font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            <form
              onSubmit={handleQuickRequest}
              className="mt-5 space-y-3 border-t border-slate-800 pt-4"
            >
              <FlatInput
                label="Your Full Name"
                placeholder="e.g. Rohit Sharma"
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
              {feedback ? (
                <p
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  className={
                    feedback.type === 'error'
                      ? 'text-xs font-semibold text-rose-300'
                      : 'text-xs font-semibold text-emerald-300'
                  }
                >
                  {feedback.text}
                </p>
              ) : null}
              <GoldCtaButton type="submit" fullWidth disabled={submitting} className="rounded-full">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Request Instant Pilot Callback</span>
                  </>
                )}
              </GoldCtaButton>
            </form>
          </GlassCard>
        </div>
      ) : null}
    </>
  )
}
