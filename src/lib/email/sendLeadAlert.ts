import nodemailer from 'nodemailer'
import { SITE_CONFIG } from '@/lib/constants/site'

export interface LeadEmailPayload {
  id: string
  fullName: string
  phone: string
  email?: string | null
  educationLevel: string
  interestedProgram: string
  source: string
}

interface SmtpConfig {
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isRealValue(value?: string): boolean {
  const trimmed = value?.trim()
  if (!trimmed) return false
  return (
    !trimmed.startsWith('your-') &&
    !trimmed.includes('your-app-password') &&
    !trimmed.includes('your-resend-api-key')
  )
}

function getRecipients(): string[] {
  const raw = process.env.LEAD_ALERT_TO_EMAIL?.trim()
  if (!raw) return []
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function resolveSmtpConfig(): SmtpConfig | null {
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  if (!isRealValue(user) || !isRealValue(pass) || !user || !pass) {
    return null
  }

  let host = process.env.SMTP_HOST?.trim()
  if (!isRealValue(host) || !host) {
    const lowerUser = user.toLowerCase()
    if (lowerUser.endsWith('@gmail.com') || lowerUser.endsWith('@googlemail.com')) {
      host = 'smtp.gmail.com'
    } else {
      host = 'smtp.hostinger.com'
    }
  }

  const parsedPort = Number(process.env.SMTP_PORT || 465)
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === 'true'
    : port === 465

  return { host, port, secure, user, pass }
}

function resolveResendKey(): string | null {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  return isRealValue(apiKey) && apiKey ? apiKey : null
}

/** Non-sensitive email alert configuration summary for /api/health diagnostics. */
export function getEmailTransportStatus(): {
  configured: boolean
  provider: 'smtp' | 'resend' | 'none'
  recipientCount: number
} {
  const recipientCount = getRecipients().length
  if (recipientCount === 0) {
    return { configured: false, provider: 'none', recipientCount: 0 }
  }
  if (resolveSmtpConfig()) {
    return { configured: true, provider: 'smtp', recipientCount }
  }
  if (resolveResendKey()) {
    return { configured: true, provider: 'resend', recipientCount }
  }
  return { configured: false, provider: 'none', recipientCount }
}

function buildLeadEmailContent(lead: LeadEmailPayload): {
  subject: string
  html: string
  text: string
} {
  const waDigits = lead.phone.replace(/\D/g, '')
  const safeName = escapeHtml(lead.fullName)
  const safePhone = escapeHtml(lead.phone)
  const safeEmail = escapeHtml(lead.email || 'Not provided')
  const safeEdu = escapeHtml(lead.educationLevel)
  const safeProgram = escapeHtml(lead.interestedProgram)
  const safeSource = escapeHtml(lead.source)
  const timestampIst = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  const subject = `New Pilot Inquiry: ${lead.fullName} (${lead.interestedProgram})`

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0A192F;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#38BDF8;font-weight:700;">
          Aviators Of Tomorrow • New Student Lead
        </p>
        <h2 style="margin:6px 0 0;font-size:20px;color:#ffffff;">${safeName} — ${safeProgram}</h2>
      </div>
      <div style="padding:24px;background:#ffffff;color:#0F172A;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#475569;width:150px;"><strong>Student Name</strong></td><td style="padding:8px 0;">${safeName}</td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>WhatsApp / Phone</strong></td><td style="padding:8px 0;"><a href="https://wa.me/${waDigits}" style="color:#0369A1;font-weight:700;">${safePhone}</a></td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>Student Email</strong></td><td style="padding:8px 0;">${safeEmail}</td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>Education Level</strong></td><td style="padding:8px 0;">${safeEdu}</td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>Target Program</strong></td><td style="padding:8px 0;">${safeProgram}</td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>Form Source</strong></td><td style="padding:8px 0;">${safeSource}</td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>Submitted (IST)</strong></td><td style="padding:8px 0;">${escapeHtml(timestampIst)}</td></tr>
          <tr><td style="padding:8px 0;color:#475569;"><strong>Supabase Lead ID</strong></td><td style="padding:8px 0;font-family:monospace;font-size:12px;">${escapeHtml(lead.id)}</td></tr>
        </table>
      </div>
    </div>
  `.trim()

  const text = [
    `New Student Lead — ${SITE_CONFIG.name}`,
    `Name: ${lead.fullName}`,
    `WhatsApp: ${lead.phone} (https://wa.me/${waDigits})`,
    `Student Email: ${lead.email || 'Not provided'}`,
    `Education: ${lead.educationLevel}`,
    `Program: ${lead.interestedProgram}`,
    `Source: ${lead.source}`,
    `Time (IST): ${timestampIst}`,
    `Lead ID: ${lead.id}`,
  ].join('\n')

  return { subject, html, text }
}

/**
 * Dispatches instant HTML + plaintext email alerts via Gmail / Hostinger SMTP (Nodemailer),
 * falling back cleanly to Resend HTTP API if RESEND_API_KEY is configured instead.
 */
export async function sendLeadEmailAlert(lead: LeadEmailPayload): Promise<{
  sent: boolean
  provider?: 'smtp' | 'resend'
  reason?: string
}> {
  const recipients = getRecipients()
  if (recipients.length === 0) {
    return { sent: false, reason: 'LEAD_ALERT_TO_EMAIL is not configured' }
  }

  const content = buildLeadEmailContent(lead)
  const smtp = resolveSmtpConfig()

  let smtpErrorReason: string | null = null

  if (smtp) {
    const envFrom = process.env.LEAD_ALERT_FROM_EMAIL?.trim()
    const smtpFrom =
      envFrom && !envFrom.includes('resend.dev')
        ? envFrom
        : `${SITE_CONFIG.name} <${smtp.user}>`

    try {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: {
          user: smtp.user,
          pass: smtp.pass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 12000,
      })

      await transporter.sendMail({
        from: smtpFrom,
        to: recipients.join(', '),
        ...(lead.email ? { replyTo: lead.email } : {}),
        subject: content.subject,
        text: content.text,
        html: content.html,
      })

      return { sent: true, provider: 'smtp' }
    } catch (err) {
      smtpErrorReason = err instanceof Error ? err.message : 'SMTP delivery error'
      console.error('[AOT Lead Alert SMTP Error]', smtpErrorReason)
      // Fall through to Resend backup if configured
    }
  }

  const resendKey = resolveResendKey()
  if (resendKey) {
    const resendFrom =
      process.env.LEAD_ALERT_FROM_EMAIL?.trim() ||
      `${SITE_CONFIG.name} <onboarding@resend.dev>`

    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: resendFrom,
          to: recipients,
          ...(lead.email ? { reply_to: lead.email } : {}),
          subject: content.subject,
          html: content.html,
          text: content.text,
        }),
        signal: AbortSignal.timeout(4000),
      })

      if (res.ok) {
        return { sent: true, provider: 'resend' }
      }
      return { sent: false, reason: `Resend HTTP ${res.status}` }
    } catch {
      return { sent: false, reason: 'Resend request failed or timed out' }
    }
  }

  return {
    sent: false,
    reason:
      smtpErrorReason ??
      'Set SMTP_USER + SMTP_PASS (Gmail/Hostinger) or RESEND_API_KEY in .env.local',
  }
}
