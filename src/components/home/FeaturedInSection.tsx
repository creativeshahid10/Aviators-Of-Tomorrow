import Image from 'next/image'
import { Newspaper } from 'lucide-react'

const MEDIA_LOGOS = [
  {
    name: 'Hindustan Times',
    src: '/images/media/featured-in-1.png',
    alt: 'Aviators Of Tomorrow featured in Hindustan Times',
  },
  {
    name: 'The Times of India',
    src: '/images/media/featured-in-1-2.png',
    alt: 'Aviators Of Tomorrow featured in The Times of India',
  },
  {
    name: 'Dailyhunt',
    src: '/images/media/featured-in-1-3.png',
    alt: 'Aviators Of Tomorrow featured in Dailyhunt',
  },
  {
    name: 'The Wire',
    src: '/images/media/featured-in-1-4.png',
    alt: 'Aviators Of Tomorrow featured in The Wire',
  },
  {
    name: 'Times Now',
    src: '/images/media/featured-in-1-5.png',
    alt: 'Aviators Of Tomorrow featured in Times Now',
  },
] as const

/** Original WordPress "Featured In" media credibility strip restored for the homepage. */
export function FeaturedInSection() {
  return (
    <section
      id="in-the-news"
      aria-label="In The News and Media Coverage"
      className="scroll-mt-24 border-y border-slate-200/80 bg-slate-50/70 py-14"
    >
      <div className="mx-auto max-w-[1480px] px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-900">
          <Newspaper className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
          <span>In The News</span>
        </div>

        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Featured Across Leading Indian Media
        </h2>

        <div className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {MEDIA_LOGOS.map((item) => (
            <div
              key={item.name}
              className="flex h-24 items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-5 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={180}
                height={64}
                className="h-12 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
