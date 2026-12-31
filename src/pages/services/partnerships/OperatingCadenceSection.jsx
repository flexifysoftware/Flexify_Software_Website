import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { ROUTES } from '@/data/navigation'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'
import PartnershipSectionHeader from './PartnershipSectionHeader'

// How a partnership runs, step by step.
const CADENCE_STEPS = [
  {
    label: 'WEEK 1',
    accent: 'tertiary',
    title: 'Alignment & Codebase Audit',
    text: 'We review your existing repositories, CI/CD pipelines, product backlog, and engineering conventions.',
  },
  {
    label: 'SPRINTS',
    accent: 'primary',
    title: 'Integrated Execution',
    text: 'Direct Slack/Teams collaboration, pull-request reviews, automated test coverage, and weekly sprint demos.',
  },
  {
    label: 'ONGOING',
    accent: 'secondary',
    title: 'Scale Up or Transition',
    text: 'Adjust team composition as product priorities shift from MVP launch to enterprise scale.',
  },
]

/** "Operating Cadence" — three delivery stages (appear in order) + the partnership call to action. */
export default function OperatingCadenceSection() {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-t border-outline-variant/30"
      containerClassName="flex flex-col gap-10"
    >
      <PartnershipSectionHeader eyebrow="Operating Cadence" title="Structured Delivery Without Micromanagement." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CADENCE_STEPS.map((step, index) => (
          <Reveal
            key={step.label}
            delay={index * 100}
            className="p-6 rounded-md bg-surface-container border border-outline-variant/50 flex flex-col gap-2"
          >
            <span className={cn('font-label text-label-md', accentText[step.accent])}>{step.label}</span>
            <h3 className="font-headline text-title-lg text-on-surface">{step.title}</h3>
            <p className="text-body-sm text-on-surface-variant">{step.text}</p>
          </Reveal>
        ))}
      </div>

      {/* Call to action */}
      <Reveal
        from="zoom"
        className="p-8 rounded-lg bg-surface-container border border-outline-variant/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-md text-on-surface">
            Looking for a Long-Term Engineering Partner?
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Share your roadmap and team structure to explore the right engagement model.
          </p>
        </div>
        <Button to={ROUTES.contactAbout('Technology Partnerships')} icon="arrow_forward" className="shrink-0">
          Discuss a Partnership
        </Button>
      </Reveal>
    </Section>
  )
}
