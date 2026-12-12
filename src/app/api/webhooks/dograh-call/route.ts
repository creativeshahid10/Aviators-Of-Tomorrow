import { NextResponse } from 'next/server'
import { sendLeadEmailAlert } from '@/lib/email/sendLeadAlert'
import { createStatelessServerClient } from '@/lib/supabase/admin'
import { sanitizeIndianPhone } from '@/lib/utils'
import type { EducationLevel } from '@/types/aviation'

const STREAM_MAP: Record<string, EducationLevel> = {
  '10th': '10th',
  '12th_PCM': '12th_PCM',
  '12th_Non_PCM': '12th_Non_PCM',
  Graduate: 'Graduate',
  CPL_Holder: 'CPL_Holder',
}

export async function POST(req: Request) {
  try {
    const expectedSecret = process.env.DOGRAH_WEBHOOK_SECRET
    const isConfigured =
      Boolean(expectedSecret) && !expectedSecret!.includes('your-dograh-webhook-secret')

    if (!isConfigured && process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Webhook authentication is not configured.' },
        { status: 503 }
      )
    }

    if (isConfigured) {
      const provided = req.headers.get('x-dograh-secret')
      if (provided !== expectedSecret) {
        return NextResponse.json({ error: 'Unauthorized webhook' }, { status: 401 })
      }
    }

    const payload = (await req.json()) as Record<string, unknown>
    const callerName =
      typeof payload.caller_name === 'string' && payload.caller_name.trim()
        ? payload.caller_name.trim()
        : 'Voice Inbound Lead'

    const rawPhone =
      typeof payload.phone_number === 'string' ? payload.phone_number : ''
    const phone = sanitizeIndianPhone(rawPhone)

    if (!phone) {
      return NextResponse.json(
        { error: 'Valid Indian phone number is required.' },
        { status: 400 }
      )
    }

    const streamKey = typeof payload.stream === 'string' ? payload.stream : ''
    const educationLevel: EducationLevel = STREAM_MAP[streamKey] ?? 'Other'
    const summary = typeof payload.summary === 'string' ? payload.summary : null

    const supabase = createStatelessServerClient()
    if (!supabase) {
      return NextResponse.json({ success: true, persisted: false }, { status: 202 })
    }

    const { data, error } = await supabase
      .from('leads')
      .insert({
        full_name: callerName,
        whatsapp_number: phone,
        education_level: educationLevel,
        interested_program: 'Inbound Voice Call',
        source: 'dograh_voice_agent',
        notes: summary,
        status: 'new',
      })
      .select('id')
      .single()

    if (error || !data) {
      return NextResponse.json({ error: 'Failed to store voice lead.' }, { status: 500 })
    }

    const emailResult = await sendLeadEmailAlert({
      id: data.id,
      fullName: callerName,
      phone,
      educationLevel,
      interestedProgram: 'Inbound Voice Call',
      source: 'dograh_voice_agent',
    })

    return NextResponse.json({
      success: true,
      persisted: true,
      leadId: data.id,
      emailSent: emailResult.sent,
      emailProvider: emailResult.provider ?? null,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid webhook payload.' }, { status: 400 })
  }
}
