import PageMeta from '@/components/common/PageMeta'
import ArticlesSection from './ArticlesSection'
import InsightsHero from './InsightsHero'

/** Insights page — engineering guides with a category filter and a reading pop-up. */
export default function InsightsPage() {
  return (
    <>
      <PageMeta
        title="Insights & Engineering Guides"
        description="Technical articles, architecture guides, and engineering perspectives on AI systems, cloud infrastructure, and product engineering from Flexify Software."
      />
      <InsightsHero />
      <ArticlesSection />
    </>
  )
}
