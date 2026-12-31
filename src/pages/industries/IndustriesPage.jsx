import PageMeta from '@/components/common/PageMeta'
import IndustriesGridSection from './IndustriesGridSection'
import IndustriesHeroSection from './IndustriesHeroSection'

/** Industries page — hero with 3D globe, then the ten industry cards. */
export default function IndustriesPage() {
  return (
    <>
      <PageMeta
        title="Industries"
        description="Industries served by Flexify Software: Healthcare, Education, FinTech, Real Estate, E-Commerce, Logistics, Manufacturing, Retail, Travel & Hospitality, and Startups."
      />
      <IndustriesHeroSection />
      <IndustriesGridSection />
    </>
  )
}
