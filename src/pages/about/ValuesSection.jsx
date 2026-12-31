import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { ROUTES } from '@/data/navigation'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

const VALUES = [
  {
    icon: 'architecture',
    accent: 'primary',
    title: 'Architecture First',
    text: 'Every system starts with clear domain boundaries, clean APIs, and scalable data models.',
  },
  {
    icon: 'verified',
    accent: 'tertiary',
    title: 'Production Quality',
    text: 'Automated testing, security-first defaults, and observability built in from day one.',
  },
  {
    icon: 'handshake',
    accent: 'secondary',
    title: 'Transparent Collaboration',
    text: 'Direct communication with the engineers building your product, with clear milestones.',
  },
]

/** 3. Engineering approach & values + "Contact Our Team" call to action. Each part animates in on scroll. */
export default function ValuesSection() {
  return (
    <Section bordered={false} containerClassName="flex flex-col gap-10">
      <Reveal className="flex flex-col gap-3 max-w-2xl">
        <Eyebrow>What We Do &amp; How We Work</Eyebrow>
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
          Our Engineering Approach &amp; Values.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VALUES.map((value, index) => (
          <Reveal
            key={value.title}
            delay={index * 100}
            className="p-6 rounded-md bg-surface-container border border-outline-variant flex flex-col gap-2"
          >
            <Icon name={value.icon} className={cn('text-title-lg', accentText[value.accent])} />
            <h3 className="font-headline text-title-lg text-on-surface">{value.title}</h3>
            <p className="text-body-md text-on-surface-variant">{value.text}</p>
          </Reveal>
        ))}
      </div>

      {/* Call to action */}
      <Reveal
        from="zoom"
        className="p-8 rounded-lg bg-surface-container-high border border-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-md text-on-surface">Ready to Work With Our Engineering Team?</h2>
          <p className="text-body-md text-on-surface-variant">
            Tell us about your upcoming product or modernization roadmap.
          </p>
        </div>
        <Button to={ROUTES.contact} icon="arrow_forward" className="shrink-0">
          Contact Our Team
        </Button>
      </Reveal>
    </Section>
  )
}
