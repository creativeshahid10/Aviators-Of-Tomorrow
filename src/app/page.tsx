import { AirlineMarquee } from '@/components/home/AirlineMarquee'
import { CampusBentoGrid } from '@/components/home/CampusBentoGrid'
import { ConversionToolsSection } from '@/components/home/ConversionToolsSection'
import { CoursesShowcase } from '@/components/home/CoursesShowcase'
import { FaqSection } from '@/components/home/FaqSection'
import { FeaturedInSection } from '@/components/home/FeaturedInSection'
import { FlagshipCourseBlock } from '@/components/home/FlagshipCourseBlock'
import { HeroSection } from '@/components/home/HeroSection'
import { MentorCredibilityBento } from '@/components/home/MentorCredibilityBento'
import { PreFooterBanner } from '@/components/home/PreFooterBanner'
import { ReviewsCarousel } from '@/components/home/ReviewsCarousel'
import { ScholarshipAndWhyChoose } from '@/components/home/ScholarshipAndWhyChoose'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildVideoObjectSchema } from '@/lib/seo/schema'

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildVideoObjectSchema('hero', '/')} />
      <JsonLd data={buildVideoObjectSchema('simulator', '/')} />
      <HeroSection />
      <CoursesShowcase />
      <FlagshipCourseBlock />
      <ScholarshipAndWhyChoose />
      <ConversionToolsSection />
      <MentorCredibilityBento />
      <AirlineMarquee />
      <CampusBentoGrid />
      <ReviewsCarousel />
      <FeaturedInSection />
      <FaqSection />
      <PreFooterBanner />
    </>
  )
}
