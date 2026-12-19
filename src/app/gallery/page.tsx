import { GalleryClient } from '@/components/gallery/GalleryClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildRouteMetadata } from '@/lib/seo/metadata'
import { buildBreadcrumbSchema, buildVideoObjectSchema } from '@/lib/seo/schema'

export const metadata = buildRouteMetadata({
  title: 'Pilot Training Photo & Video Gallery | Aviators Of Tomorrow',
  description:
    'Explore Aviators Of Tomorrow Dwarka Sector 7 DGCA CPL classrooms, 30-hour glass cockpit simulator sessions, cadet pilot photos, and Capt. Siya training videos.',
  path: '/gallery',
})

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />
      <JsonLd data={buildVideoObjectSchema('hero', '/gallery')} />
      <JsonLd data={buildVideoObjectSchema('simulator', '/gallery')} />

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-24 sm:px-6 md:pt-28 lg:px-8">
        <h1 className="sr-only">Aviators Of Tomorrow Photo &amp; Video Gallery</h1>
        <GalleryClient />
      </div>
    </>
  )
}
