import { NextResponse } from 'next/server'
import { sendLeadEmailAlert } from '@/lib/email/sendLeadAlert'
import { checkRateLimit } from '@/lib/security/rateLimit'
import { createStatelessServerClient } from '@/lib/supabase/admin'
import { sanitizeIndianPhone } from '@/lib/utils'
import type { EducationLevel, Json } from '@/types/aviation'

const ALLOWED_EDU_LEVELS = new Set<EducationLevel>([
  '10th',
  '12th_PCM',
  '12th_Non_PCM',
  'Graduate',
  'CPL_Holder',
  'Other',
])

export async function POST(req: Request) {
  try {
    if (!checkRateLimit(req, 'leads')) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a minute.' },
        { status: 429 }
      )
    }
    const body = (await req.json()) as Record<string, unknown>

    const fullName = typeof body.full_name === 'string' ? body.full_name.trim() : ''
    const rawPhone =
      typeof body.whatsapp_number === 'string' ? body.whatsapp_number : ''
    const phone = sanitizeIndianPhone(rawPhone)

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: 'Please enter a valid full name (minimum 2 characters).' },
        { status: 400 }
      )
    }

    if (!phone) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit Indian WhatsApp number.' },
        { status: 400 }
      )
    }

    const interestedProgram =
      typeof body.interested_program === 'string' && body.interested_program.trim()
        ? body.interested_program.trim()
        : 'DGCA CPL Ground Classes'

    const educationLevel =
      typeof body.education_level === 'string' &&
      ALLOWED_EDU_LEVELS.has(body.education_level as EducationLevel)
        ? (body.education_level as EducationLevel)
        : 'Other'

    const source =
      typeof body.source === 'string' && body.source.trim()
        ? body.source.trim()
        : 'website_homepage'

    const email =
      typeof body.email === 'string' && body.email.trim()
        ? body.email.trim()
        : null

    const metadata =
      body.metadata && typeof body.metadata === 'object'
        ? (body.metadata as Json)
        : {}

    const supabase = createStatelessServerClient()
    if (!supabase) {
      return NextResponse.json(
        {
          success: true,
          persisted: false,
          message:
            'Validation passed. Connect Supabase credentials in .env.local to persist leads.',
        },
        { status: 202 }
      )
    }

    const { data, error } = await supabase
      .from('leads')
      .insert({
        full_name: fullName,
        whatsapp_number: phone,
        email,
        education_level: educationLevel,
        interested_program: interestedProgram,
        source,
        utm_source:
          typeof body.utm_source === 'string' ? body.utm_source.trim() : null,
        utm_campaign:
          typeof body.utm_campaign === 'string' ? body.utm_campaign.trim() : null,
        metadata,
        status: 'new',
      })
      .select('id, created_at')
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Unable to save lead right now. Please retry.' },
        { status: 500 }
      )
    }

    // Optional instant admissions webhook + server email alert dispatch
    const alertWebhook = process.env.ADMISSIONS_ALERT_WEBHOOK_URL?.trim()
    const [emailSettled] = await Promise.allSettled([
      sendLeadEmailAlert({
        id: data.id,
        fullName,
        phone,
        email,
        educationLevel,
        interestedProgram,
        source,
      }),
      ...(alertWebhook
        ? [
            fetch(alertWebhook, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                id: data.id,
                name: fullName,
                phone,
                email,
                program: interestedProgram,
                education_level: educationLevel,
                source,
              }),
              signal: AbortSignal.timeout(4000),
            }),
          ]
        : []),
    ])

    const emailResult =
      emailSettled.status === 'fulfilled'
        ? emailSettled.value
        : { sent: false, provider: undefined }

    return NextResponse.json({
      success: true,
      persisted: true,
      leadId: data.id,
      emailSent: emailResult.sent,
      emailProvider: emailResult.provider ?? null,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }
}
