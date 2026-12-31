import CtaBanner from '@/components/common/CtaBanner'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { processSteps } from '@/data/process'

/** 6. Six-step delivery process (steps appear in order) + "Start a Project" call to action. */
export default function ProcessSection() {
  return (
    <Section tone="low" bordered={false} containerClassName="flex flex-col gap-10">
      <SectionHeader eyebrow="How We Build" title="From Vision to Reality." />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {processSteps.map((step, index) => (
          <Reveal
            key={step.number}
            delay={index * 80}
            className="p-4 rounded-md bg-surface-container border border-outline-variant"
          >
            <span className="font-label text-label-md text-tertiary block mb-1">{step.number}</span>
            <h3 className="font-headline text-title-md text-on-surface">{step.title}</h3>
          </Reveal>
        ))}
      </div>

      <CtaBanner
        title="Have an Idea? Let's Engineer It."
        description="Start a conversation with our engineering leads on our dedicated Contact page."
        actionLabel="Start a Project"
        actionIcon="arrow_forward"
      />
    </Section>
  )
}
