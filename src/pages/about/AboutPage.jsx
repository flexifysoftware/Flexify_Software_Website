import PageMeta from '@/components/common/PageMeta'
import HeroSection from './HeroSection'
import MissionVisionSection from './MissionVisionSection'
import ValuesSection from './ValuesSection'

/** About Us page — each block of the page is its own section file in this folder. */
export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about Flexify Software: our mission, vision, engineering approach, and values."
      />
      <HeroSection />
      <MissionVisionSection />
      <ValuesSection />
    </>
  )
}
