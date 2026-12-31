import { Fragment } from 'react'
import { useParams } from 'react-router-dom'
import PageMeta from '@/components/common/PageMeta'
import { getServiceBySlug } from '@/data/services'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import ServiceCapabilities from './detail/ServiceCapabilities'
import ServiceHero from './detail/ServiceHero'

/**
 * One page template for AI, Product, Enterprise and Cloud & Data Engineering.
 * The address decides which service is shown: /services/ai-engineering → slug "ai-engineering".
 * All text comes from the service's `detail` field in src/data/services.js.
 */
export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  // Unknown address (or a service without its own detail content) → 404 page.
  if (!service?.detail) return <NotFoundPage />

  // key: switching to another service starts the page fresh, so its scroll animations play again.
  return (
    <Fragment key={service.slug}>
      <PageMeta title={service.title} description={service.detail.intro} />
      <ServiceHero service={service} />
      <ServiceCapabilities serviceTitle={service.title} detail={service.detail} />
    </Fragment>
  )
}
