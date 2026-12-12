import { NextResponse } from 'next/server'
import { SITE_CONFIG } from '@/lib/constants/site'
import { VIDEO_CATALOG } from '@/lib/seo/schema'

export const dynamic = 'force-static'

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function GET() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '')
  const hero = VIDEO_CATALOG.hero
  const sim = VIDEO_CATALOG.simulator

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${baseUrl}/</loc>
    <video:video>
      <video:thumbnail_loc>${baseUrl}${hero.thumbnailPath}</video:thumbnail_loc>
      <video:title>${escapeXml(hero.name)}</video:title>
      <video:description>${escapeXml(hero.description)}</video:description>
      <video:content_loc>${baseUrl}${hero.contentPath}</video:content_loc>
      <video:duration>${hero.durationSeconds}</video:duration>
      <video:publication_date>${hero.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
  <url>
    <loc>${baseUrl}/programs/dgca-cpl-ground-classes</loc>
    <video:video>
      <video:thumbnail_loc>${baseUrl}${sim.thumbnailPath}</video:thumbnail_loc>
      <video:title>${escapeXml(sim.name)}</video:title>
      <video:description>${escapeXml(sim.description)}</video:description>
      <video:content_loc>${baseUrl}${sim.contentPath}</video:content_loc>
      <video:duration>${sim.durationSeconds}</video:duration>
      <video:publication_date>${sim.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
  <url>
    <loc>${baseUrl}/pilot-guide/flight-simulator-training-cpl</loc>
    <video:video>
      <video:thumbnail_loc>${baseUrl}${sim.thumbnailPath}</video:thumbnail_loc>
      <video:title>${escapeXml(sim.name)}</video:title>
      <video:description>${escapeXml(sim.description)}</video:description>
      <video:content_loc>${baseUrl}${sim.contentPath}</video:content_loc>
      <video:duration>${sim.durationSeconds}</video:duration>
      <video:publication_date>${sim.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
