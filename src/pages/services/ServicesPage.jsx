import PageMeta from '@/components/common/PageMeta'
import ServicesGrid from './overview/ServicesGrid'
import ServicesHero from './overview/ServicesHero'

/** Services overview page: hero + one card per service. */
export default function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Explore Flexify Software's five engineering practices: AI, Product, Enterprise, Cloud & Data Engineering, and Technology Partnerships."
      />
      <ServicesHero />
      <ServicesGrid />
    </>
  )
}
