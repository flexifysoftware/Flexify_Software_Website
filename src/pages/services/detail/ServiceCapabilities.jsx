import CtaBanner from '@/components/common/CtaBanner'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { ROUTES } from '@/data/navigation'
import { cn } from '@/utils/cn'

/** Capability cards of a service + its call-to-action box. The cards appear one after another. */
export default function ServiceCapabilities({ serviceTitle, detail }) {
  return (
    <Section tone="low" bordered={false} containerClassName="flex flex-col gap-10">
      {detail.capabilitiesTitle && (
        <Reveal>
          <h2 className="font-headline text-headline-lg text-on-surface">{detail.capabilitiesTitle}</h2>
        </Reveal>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {detail.capabilities.map((capability, index) => (
          <Reveal
            key={capability.title}
            delay={(index % 4) * 100}
            className={cn(
              'p-5 rounded-md bg-surface-container border border-outline-variant',
              capability.wide && 'sm:col-span-2',
            )}
          >
            <h3 className="font-headline text-title-lg text-on-surface mb-1">{capability.title}</h3>
            <p className={cn('text-body-sm text-on-surface-variant', capability.balance && 'text-balance')}>
              {capability.text}
            </p>
          </Reveal>
        ))}
      </div>

      <CtaBanner
        size="md"
        title={detail.cta.title}
        description={detail.cta.text}
        actionLabel={detail.cta.label}
        actionTo={ROUTES.contactAbout(serviceTitle)}
      />
    </Section>
  )
}
