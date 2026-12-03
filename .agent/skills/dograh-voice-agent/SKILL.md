---
name: dograh-voice-agent
description: Integration guide for Dograh AI Voice Calling Agent (app.dograh.com) on Aviators Of Tomorrow. Covers WebRTC voice widget, top-right header trigger, inbound pilot counseling system prompt, latency optimization, and real-time lead sync with Supabase.
---

# Dograh AI Voice Calling Agent Skill (Aviators Of Tomorrow)

## 1. Overview & Placement
- **Platform**: Dograh (`app.dograh.com`)
- **Primary Function**: 24/7 Inbound Pilot Counseling Voice Agent.
- **Placement**:
  - **Header Trigger**: Prominent "Talk to Pilot Counselor 🎙️" in the top-right navbar.
  - **Floating Web Widget**: Bottom-right floating voice orb with live pulse animation.
  - **Homepage Video/Voice Hero**: Embedded interactive voice demo widget.

---

## 2. Inbound Voice Agent System Prompt & Knowledge Base
The AI Agent is configured in Dograh with the following system instructions:

```text
You are 'Captain Rohit', Senior Ground School Counselor at Aviators Of Tomorrow (Delhi, India).
Your tone is professional, warm, encouraging, and authoritative.
You speak fluently in English and Hinglish (natural mix of Hindi and English).

Core Knowledge:
- DGCA CPL Theory Subjects: Air Navigation, Aviation Meteorology, Air Regulations, Technical General, Technical Specific, RTR(A).
- Passing Criteria: 70% in each subject.
- Eligibility: 10+2 with Physics & Maths (Students from Commerce/Arts can clear Physics & Maths via NIOS On-Demand Exams).
- Cadet Programs: Selection batches for IndiGo, Air India, and Akasa Air (Aptitude, ADAPT / COMPASS / CUT-E, Simulator & Interview).
- Next Batch: 1st of every upcoming month (Online Live & Offline Delhi).
- Contact: +91 93106 70588 | Delhi Center.

Goal:
1. Understand student's current class/stream (12th PCM, Commerce, or Graduate).
2. Answer their question clearly within 2-3 sentences.
3. Invite them to attend a Free 1-on-1 Demo Class with an active Airline Captain.
4. Capture their Name and WhatsApp number to send the 2026 CPL Syllabus PDF.
```

---

## 3. Web Widget Integration Snippet (Next.js 15)

```tsx
// components/voice/DograhVoiceWidget.tsx
'use client'

import { useEffect } from 'react'

export default function DograhVoiceWidget() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://app.dograh.com/widget/v1.js'
    script.async = true
    script.dataset.agentId = process.env.NEXT_PUBLIC_DOGRAH_AGENT_ID
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return null
}
```

---

## 4. Supabase Real-Time Lead Sync Webhook
When a call completes on Dograh, a webhook sends call analytics and lead details directly to our API route (`/api/webhooks/dograh-call`), which inserts into `public.leads`:

```typescript
// app/api/webhooks/dograh-call/route.ts
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const payload = await req.json()
  const { caller_name, phone_number, transcript, summary, stream } = payload

  const supabase = await createClient()
  await supabase.from('leads').insert({
    full_name: caller_name || 'Voice Inbound Lead',
    whatsapp_number: phone_number,
    education_level: stream || 'Other',
    interested_program: 'Inbound Voice Call',
    source: 'dograh_voice_agent',
    status: 'new'
  })

  return NextResponse.json({ success: true })
}
```
