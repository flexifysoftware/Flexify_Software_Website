import PageMeta from '@/components/common/PageMeta'
import FeaturedWorkSection from './FeaturedWorkSection'
import GatewaySection from './GatewaySection'
import HeroSection from './HeroSection'
import IntroSection from './IntroSection'
import ProcessSection from './ProcessSection'
import ServicesSection from './ServicesSection'

/** Home page — each block of the page is its own section file in this folder. */
export default function HomePage() {
  return (
    <>
      <PageMeta description="Flexify Software builds scalable software, intelligent AI solutions, and modern digital products that help businesses move forward." />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <GatewaySection />
      <FeaturedWorkSection />
      <ProcessSection />
    </>
  )
}
