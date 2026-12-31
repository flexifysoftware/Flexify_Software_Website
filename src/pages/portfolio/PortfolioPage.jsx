import PageMeta from '@/components/common/PageMeta'
import ClientFeedbackSection from './ClientFeedbackSection'
import PortfolioHero from './PortfolioHero'
import ShowcaseSection from './ShowcaseSection'

/** Portfolio ("Our Work") page — each block is its own section file in this folder. */
export default function PortfolioPage() {
  return (
    <>
      <PageMeta
        title="Our Work & Capability Showcases"
        description="Explore Flexify Software's illustrative capability showcases across AI orchestration, cloud fintech architecture, and cross-platform mobile ecosystems."
      />
      <PortfolioHero />
      <ShowcaseSection />
      <ClientFeedbackSection />
    </>
  )
}
