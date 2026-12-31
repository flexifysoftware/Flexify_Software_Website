import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

const PRINCIPLES = [
  {
    label: '01 · AUTONOMY',
    accent: 'tertiary',
    title: 'Direct Ownership',
    text: 'Own features from technical specification through production deployment.',
  },
  {
    label: '02 · RIGOR',
    accent: 'primary',
    title: 'Pragmatic Architecture',
    text: 'Choose the right tool for reliability and clarity, never hype.',
  },
  {
    label: '03 · MENTORSHIP',
    accent: 'secondary',
    title: 'Peer Code Reviews',
    text: 'Constructive feedback loops that sharpen every engineer on the team.',
  },
  {
    label: '04 · IMPACT',
    accent: 'tertiary',
    title: 'Meaningful Delivery',
    text: 'See your systems streamline real operations for growing businesses.',
  },
]

/** 3. Life at Flexify: team culture (slides in) + four working principles (appear one by one). */
export default function LifeSection() {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-y border-outline-variant/40"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <Reveal from="left" className="lg:col-span-6 flex flex-col gap-4">
        <Eyebrow>Life at Flexify</Eyebrow>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          Focused Engineering Without Corporate Bloat.
        </h2>
        <p className="text-body-md text-on-surface-variant text-pretty">
          We believe great software comes from small, focused teams given clear goals and the autonomy to do their best
          work. Every engineer has a voice in architecture, product usability, and delivery cadence.
        </p>
      </Reveal>

      <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PRINCIPLES.map((principle, index) => (
          <Reveal
            key={principle.label}
            delay={100 + index * 100}
            className="p-5 rounded-md bg-surface-container border border-outline-variant/60 flex flex-col gap-2"
          >
            <span className={cn('font-label text-label-md', accentText[principle.accent])}>{principle.label}</span>
            <h3 className="font-headline text-title-md text-on-surface">{principle.title}</h3>
            <p className="text-body-sm text-on-surface-variant">{principle.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
