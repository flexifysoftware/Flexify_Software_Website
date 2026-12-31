import ServiceCard from '@/components/common/ServiceCard'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import TextLink from '@/components/ui/TextLink'
import { ROUTES } from '@/data/navigation'
import { services } from '@/data/services'

/** 3. The five service cards (3D tilt on hover). They rise into view one after another. */
export default function ServicesSection() {
  return (
    <Section containerClassName="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Core Services"
        title="Five Specialized Engineering Practices."
        action={<TextLink to={ROUTES.services}>View All Services</TextLink>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const wide = index === services.length - 1 // the last card spans two columns
          return (
            <Reveal key={service.slug} delay={(index % 3) * 100} className={wide ? 'md:col-span-2' : undefined}>
              <ServiceCard service={service} wide={wide} />
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
