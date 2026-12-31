import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

const STATEMENTS = [
  {
    label: 'OUR MISSION',
    accent: 'primary',
    title: 'Engineer Software That Scales With Business Ambition.',
    text: 'We combine senior engineering discipline, modern cloud infrastructure, and applied AI to turn complex operational and product challenges into dependable software.',
  },
  {
    label: 'OUR VISION',
    accent: 'tertiary',
    title: 'Long-Term Technology Partnerships Built on Craft.',
    text: 'To be the trusted engineering partner for organizations that value maintainable codebases, transparent collaboration, and measurable production reliability.',
  },
]

/** 2. Mission and vision cards. They slide in from opposite sides. */
export default function MissionVisionSection() {
  return (
    <Section tone="low" containerClassName="grid grid-cols-1 md:grid-cols-2 gap-8">
      {STATEMENTS.map((item, index) => (
        <Reveal
          key={item.label}
          from={index === 0 ? 'left' : 'right'}
          className="p-8 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-3"
        >
          <span className={cn('font-label text-label-md', accentText[item.accent])}>{item.label}</span>
          <h2 className="font-headline text-headline-md text-on-surface">{item.title}</h2>
          <p className="text-body-md text-on-surface-variant text-pretty">{item.text}</p>
        </Reveal>
      ))}
    </Section>
  )
}
