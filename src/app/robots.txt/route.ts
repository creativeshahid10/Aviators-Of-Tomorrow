import { NextResponse } from 'next/server'
import { SITE_CONFIG } from '@/lib/constants/site'

export function GET() {
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /admin/',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    '',
    'User-agent: GPTBot',
    'User-agent: OAI-SearchBot',
    'User-agent: PerplexityBot',
    'User-agent: ClaudeBot',
    'User-agent: Google-Extended',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /admin/',
    '',
    `Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    `Sitemap: ${SITE_CONFIG.url}/video-sitemap.xml`,
    '',
  ].join('\n')

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
