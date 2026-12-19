import type { MetadataRoute } from 'next'
import { PILOT_BLOG_ARTICLES } from '@/data/blogs'
import { CITY_HUBS, CORE_PROGRAMS, PILOT_GUIDES } from '@/data/catalog'
import { SITE_CONFIG } from '@/lib/constants/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '')
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/programs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/airline-preparation-classes`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pilot-guide`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/faculty-and-mentors`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/student-results-hall-of-fame`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/payments`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/jobs`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/eligibility-quiz`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pilot-guide/pilot-training-cost-calculator`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/free-resources/dgca-mock-test`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/free-resources/syllabus-download`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/book-free-counseling`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/faqs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ]

  const programRoutes: MetadataRoute.Sitemap = CORE_PROGRAMS.map((program) => ({
    url: `${baseUrl}${program.path}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: program.slug === 'dgca-cpl-ground-classes' ? 0.98 : 0.9,
  }))

  const guideRoutes: MetadataRoute.Sitemap = PILOT_GUIDES.map((guide) => ({
    url: `${baseUrl}${guide.path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const cityRoutes: MetadataRoute.Sitemap = CITY_HUBS.map((city) => ({
    url: `${baseUrl}${city.path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.82,
  }))

  const blogRoutes: MetadataRoute.Sitemap = PILOT_BLOG_ARTICLES.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const combined = [
    ...staticRoutes,
    ...programRoutes,
    ...guideRoutes,
    ...cityRoutes,
    ...blogRoutes,
  ]
  const seen = new Set<string>()
  return combined.filter((entry) => {
    if (seen.has(entry.url)) return false
    seen.add(entry.url)
    return true
  })
}
