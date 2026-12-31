import PageMeta from '@/components/common/PageMeta'
import CareerAreasSection from './CareerAreasSection'
import HeroSection from './HeroSection'
import LifeSection from './LifeSection'
import OpportunitiesSection from './OpportunitiesSection'
import WhyJoinSection from './WhyJoinSection'

/** Careers page — each block of the page is its own section file in this folder. */
export default function CareersPage() {
  return (
    <>
      <PageMeta
        title="Careers"
        description="Explore engineering culture, learning, and career opportunities at Flexify Software."
      />
      <HeroSection />
      <WhyJoinSection />
      <LifeSection />
      <CareerAreasSection />
      <OpportunitiesSection />
    </>
  )
}
