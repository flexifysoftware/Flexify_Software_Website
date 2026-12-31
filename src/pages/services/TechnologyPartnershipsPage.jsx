import PageMeta from '@/components/common/PageMeta'
import EngagementModelsSection from './partnerships/EngagementModelsSection'
import OperatingCadenceSection from './partnerships/OperatingCadenceSection'
import PartnershipsHero from './partnerships/PartnershipsHero'

/** Technology Partnerships page (custom layout, so it does not use the service template). */
export default function TechnologyPartnershipsPage() {
  return (
    <>
      <PageMeta
        title="Technology Partnerships"
        description="Dedicated development teams, technical consulting, engineering team extension, and long-term product engineering support from Flexify Software."
      />
      <PartnershipsHero />
      <EngagementModelsSection />
      <OperatingCadenceSection />
    </>
  )
}
