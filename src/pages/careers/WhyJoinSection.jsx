import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'
import CareersHeading from './CareersHeading'

const REASONS = [
  {
    icon: 'auto_stories',
    accent: 'tertiary',
    title: 'Learn & Grow',
    text: 'Continuous hands-on learning across architecture reviews, modern engineering tooling, and real production problem solving.',
  },
  {
    icon: 'memory',
    accent: 'primary',
    title: 'Work With Modern Technologies',
    text: 'Build with TypeScript, Python, Next.js, React Native, LLM orchestration, Docker, Kubernetes, and cloud-native infrastructure.',
  },
  {
    icon: 'lightbulb',
    accent: 'secondary',
    title: 'Solve Real-World Problems',
    text: 'Ship software that directly powers manufacturing, construction, fintech, and enterprise operations—not throwaway prototypes.',
  },
  {
    icon: 'diversity_3',
    accent: 'tertiary',
    title: 'Collaborative Environment',
    text: 'Work directly alongside product designers, backend architects, and AI engineers in a transparent, low-ego team culture.',
  },
  {
    icon: 'verified',
    accent: 'primary',
    title: 'Engineering Excellence',
    text: 'Clean code standards, thoughtful pull-request reviews, automated testing, and maintainable system design from day one.',
  },
  {
    icon: 'trending_up',
    accent: 'secondary',
    title: 'Career Development',
    text: 'Clear technical growth paths with increasing ownership over architecture decisions, delivery quality, and client leadership.',
  },
]

// The card border lights up in the card's own accent color on hover.
const HOVER_BORDER = {
  primary: 'hover:border-primary/60',
  secondary: 'hover:border-secondary/60',
  tertiary: 'hover:border-tertiary/60',
}

/** 2. Six reasons to work at Flexify, rising into view one after another. */
export default function WhyJoinSection() {
  return (
    <Section bordered={false} containerClassName="flex flex-col gap-10">
      <CareersHeading
        eyebrow="Why Work With Flexify"
        accent="primary"
        title="Craftsmanship, Ownership, and Continuous Growth."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REASONS.map((reason, index) => (
          <Reveal
            as="article"
            key={reason.title}
            delay={(index % 3) * 100}
            className={cn(
              'p-6 rounded-lg bg-surface-container-low border border-outline-variant/60 transition-colors flex flex-col gap-3',
              HOVER_BORDER[reason.accent],
            )}
          >
            <Icon name={reason.icon} className={cn('text-title-lg', accentText[reason.accent])} />
            <h3 className="font-headline text-title-lg text-on-surface">{reason.title}</h3>
            <p className="text-body-md text-on-surface-variant text-pretty">{reason.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
