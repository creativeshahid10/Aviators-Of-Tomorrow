import { NextResponse } from 'next/server'
import { getEmailTransportStatus } from '@/lib/email/sendLeadAlert'
import { isSupabaseConfigured } from '@/lib/supabase/client'

export async function GET() {
  const emailStatus = getEmailTransportStatus()

  return NextResponse.json({
    status: 'ok',
    service: 'aviators-of-tomorrow-platform',
    supabaseConfigured: isSupabaseConfigured(),
    emailAlertsConfigured: emailStatus.configured,
    emailProvider: emailStatus.provider,
    emailRecipientCount: emailStatus.recipientCount,
    dograhConfigured: Boolean(
      process.env.NEXT_PUBLIC_DOGRAH_AGENT_ID &&
        !process.env.NEXT_PUBLIC_DOGRAH_AGENT_ID.includes('your-dograh-agent-id')
    ),
    dograhWebhookProtected: Boolean(
      process.env.DOGRAH_WEBHOOK_SECRET &&
        !process.env.DOGRAH_WEBHOOK_SECRET.includes('your-dograh-webhook-secret')
    ),
    gaConfigured: Boolean(
      process.env.NEXT_PUBLIC_GA_ID &&
        /^G-[A-Z0-9]+$/i.test(process.env.NEXT_PUBLIC_GA_ID.trim()) &&
        !process.env.NEXT_PUBLIC_GA_ID.includes('XXXX')
    ),
  })
}
