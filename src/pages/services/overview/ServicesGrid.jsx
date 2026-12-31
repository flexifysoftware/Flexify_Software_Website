import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { services } from '@/data/services'
import ServiceOverviewCard from './ServiceOverviewCard'

/** Grid of all five services, rising into view one after another. The last card spans two columns. */
export default function ServicesGrid() {
  return (
    <Section tone="low" bordered={false} containerClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => {
        const wide = index === services.length - 1
        return (
          <Reveal key={service.slug} delay={(index % 3) * 100} className={wide ? 'md:col-span-2' : undefined}>
            <ServiceOverviewCard service={service} wide={wide} />
          </Reveal>
        )
      })}
    </Section>
  )
}
