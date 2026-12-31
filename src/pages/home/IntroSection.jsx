import Eyebrow from '@/components/ui/Eyebrow'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import TextLink from '@/components/ui/TextLink'
import { ROUTES } from '@/data/navigation'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

const HIGHLIGHTS = [
  { icon: 'psychology', accent: 'tertiary', title: 'AI-Native', text: 'LLMs, RAG, & autonomous agents.' },
  { icon: 'layers', accent: 'primary', title: 'Product Focus', text: 'Web, mobile, & SaaS platforms.' },
  { icon: 'domain', accent: 'secondary', title: 'Enterprise Grade', text: 'Microservices & modernization.' },
  { icon: 'cloud_done', accent: 'tertiary', title: 'Cloud & DevOps', text: 'AWS, Azure, Docker & K8s.' },
]

/** 2. Company introduction with four highlight tiles. Text slides in, tiles rise one by one. */
export default function IntroSection() {
  return (
    <Section tone="low" containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <Reveal from="left" className="lg:col-span-7 flex flex-col gap-5">
        <Eyebrow>About Flexify Software</Eyebrow>
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
          Technology That Moves Business Forward.
        </h2>
        <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty">
          At Flexify Software, we combine engineering excellence, modern technology, and innovative thinking to help
          businesses transform ideas into impactful digital solutions.
        </p>
        <div className="pt-2">
          <TextLink to={ROUTES.about}>Read Our Full Company Profile</TextLink>
        </div>
      </Reveal>

      <div className="lg:col-span-5 grid grid-cols-2 gap-4">
        {HIGHLIGHTS.map((item, index) => (
          <Reveal
            key={item.title}
            delay={100 + index * 100}
            className="p-5 rounded-md bg-surface-container border border-outline-variant flex flex-col gap-2"
          >
            <Icon name={item.icon} className={cn('text-title-lg', accentText[item.accent])} />
            <span className="font-headline text-title-md text-on-surface">{item.title}</span>
            <span className="text-body-sm text-on-surface-variant">{item.text}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
