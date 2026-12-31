import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import TextLink from '@/components/ui/TextLink'
import { ROUTES } from '@/data/navigation'

const GATEWAYS = [
  {
    eyebrow: '3D TECHNOLOGY ECOSYSTEM',
    title: 'Modern Stack. Proven Tools.',
    text: 'React, Next.js, Java, Spring Boot, Python, Node.js, React Native, PostgreSQL, AWS, Docker, and Kubernetes.',
    linkLabel: 'Explore Interactive 3D Ecosystem',
    to: ROUTES.technologies,
  },
  {
    eyebrow: 'INDUSTRIES WE SERVE',
    title: 'Domain-Ready Engineering.',
    text: 'Delivering tailored platforms across Healthcare, FinTech, Education, E-Commerce, Logistics, Real Estate, and Startups.',
    linkLabel: 'View Industry Solutions',
    to: ROUTES.industries,
  },
]

/** 4. Two gateway cards: Technologies and Industries. They slide in from opposite sides. */
export default function GatewaySection() {
  return (
    <Section tone="low" containerClassName="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {GATEWAYS.map((item, index) => (
        <Reveal
          key={item.to}
          from={index === 0 ? 'left' : 'right'}
          className="p-8 rounded-lg bg-surface-container border border-outline-variant flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md text-tertiary">{item.eyebrow}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">{item.title}</h2>
            <p className="text-body-md text-on-surface-variant">{item.text}</p>
          </div>
          <TextLink to={item.to} className="w-fit">
            {item.linkLabel}
          </TextLink>
        </Reveal>
      ))}
    </Section>
  )
}
