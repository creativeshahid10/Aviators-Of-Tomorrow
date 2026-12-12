import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/security/rateLimit'
import { createStatelessServerClient } from '@/lib/supabase/admin'
import type { Json } from '@/types/aviation'

export async function POST(req: Request) {
  try {
    if (!checkRateLimit(req, 'mock-tests')) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a minute.' },
        { status: 429 }
      )
    }
    const body = (await req.json()) as Record<string, unknown>

    const subject = typeof body.subject === 'string' ? body.subject.trim() : ''
    const score = typeof body.score === 'number' ? body.score : -1
    const totalQuestions =
      typeof body.total_questions === 'number' ? body.total_questions : 0
    const leadId = typeof body.lead_id === 'string' ? body.lead_id : null

    if (!subject || score < 0 || totalQuestions <= 0 || score > totalQuestions) {
      return NextResponse.json(
        { error: 'Invalid mock test submission payload.' },
        { status: 400 }
      )
    }

    const supabase = createStatelessServerClient()
    if (!supabase) {
      return NextResponse.json(
        {
          success: true,
          persisted: false,
          percentage: Number(((score / totalQuestions) * 100).toFixed(2)),
        },
        { status: 202 }
      )
    }

    const { data, error } = await supabase
      .from('mock_tests')
      .insert({
        lead_id: leadId,
        subject,
        score,
        total_questions: totalQuestions,
        answers: Array.isArray(body.answers) ? (body.answers as Json) : [],
      })
      .select('id, percentage')
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Unable to record mock test result.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      persisted: true,
      id: data.id,
      percentage: data.percentage,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }
}
