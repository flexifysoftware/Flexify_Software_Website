import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'
import PartnershipSectionHeader from './PartnershipSectionHeader'

// The six ways clients can work with Flexify Software.
const ENGAGEMENT_MODELS = [
  {
    icon: 'groups',
    accent: 'tertiary',
    title: 'Dedicated Development Teams',
    text: 'Cross-functional squads covering frontend, backend, AI, and QA—embedded directly into your sprint cadence and repositories.',
  },
  {
    icon: 'architecture',
    accent: 'primary',
    title: 'Technical Consulting',
    text: 'System architecture reviews, technology stack selection, security audits, and AI feasibility assessments before major investments.',
  },
  {
    icon: 'group_add',
    accent: 'secondary',
    title: 'Engineering Team Extension',
    text: 'Augment your internal engineering organization with specialized React, Node.js, Python, mobile, or cloud engineers on demand.',
  },
  {
    icon: 'handshake',
    accent: 'tertiary',
    title: 'Long-Term Development Partnerships',
    text: 'Multi-quarter roadmap execution where we co-own technical debt reduction, feature velocity, and platform evolution.',
  },
  {
    icon: 'support_agent',
    accent: 'primary',
    title: 'Product Engineering Support',
    text: 'Ongoing maintenance, dependency upgrades, performance profiling, and L2/L3 production issue resolution for live platforms.',
  },
  {
    icon: 'sync_alt',
    accent: 'secondary',
    title: 'Transparent Knowledge Transfer',
    text: 'Clean documentation, architectural decision records, and full source ownership so your internal team stays in complete control.',
  },
]

/** "Engagement Models" — six partnership capability cards, rising into view one after another. */
export default function EngagementModelsSection() {
  return (
    <Section bordered={false} containerClassName="flex flex-col gap-12">
      <PartnershipSectionHeader
        eyebrow="Engagement Models"
        title="Flexible Collaboration Built Around Your Team."
        accent="primary"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ENGAGEMENT_MODELS.map((model, index) => (
          <Reveal
            as="article"
            key={model.title}
            delay={(index % 3) * 100}
            className="p-6 rounded-md bg-surface-container-low border border-outline-variant/50 flex flex-col gap-3"
          >
            <Icon name={model.icon} className={cn('text-title-lg', accentText[model.accent])} />
            <h3 className="font-headline text-title-lg text-on-surface">{model.title}</h3>
            <p className="text-body-md text-on-surface-variant text-pretty">{model.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
