import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { industries } from '@/data/industries'
import { ROUTES } from '@/data/navigation'
import IndustryCard from './IndustryCard'

/** The ten industry cards (rising into view one after another) + call to action. */
export default function IndustriesGridSection() {
  return (
    <Section bordered={false} containerClassName="flex flex-col gap-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {industries.map((industry, index) => (
          <Reveal key={industry.id} delay={(index % 2) * 100}>
            <IndustryCard industry={industry} />
          </Reveal>
        ))}
      </div>

      {/* Call to action */}
      <Reveal
        from="zoom"
        className="p-8 rounded-lg bg-surface-container border border-outline-variant/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-md text-on-surface">Building for Your Industry?</h2>
          <p className="text-body-md text-on-surface-variant">
            Tell us about your domain workflows and let&apos;s map out the right software architecture.
          </p>
        </div>
        <Button to={ROUTES.contact} icon="arrow_forward" className="shrink-0">
          Start a Conversation
        </Button>
      </Reveal>
    </Section>
  )
}
