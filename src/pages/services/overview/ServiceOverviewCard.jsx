import Icon from '@/components/ui/Icon'
import TiltCard from '@/components/ui/TiltCard'
import { ROUTES } from '@/data/navigation'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

/**
 * Service card on the Services overview page:
 * "02 / PRODUCT ENGINEERING — Product Engineering — capabilities — Explore Service →"
 * `wide` gives the text more room (the last card spans two columns).
 */
export default function ServiceOverviewCard({ service, wide = false }) {
  const accent = accentText[service.accent]

  return (
    <TiltCard
      to={ROUTES.service(service.slug)}
      className="h-full p-8 rounded-lg bg-surface-container border border-outline-variant hover:border-primary flex flex-col justify-between gap-6"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className={cn('font-label text-label-md', accent)}>
            {service.number} / {service.fullLabel}
          </span>
          <Icon name={service.icon} className={cn('text-title-lg', accent)} />
        </div>
        <h2 className="font-headline text-headline-md text-on-surface group-hover:text-primary">{service.title}</h2>
        <p className={cn('text-body-md text-on-surface-variant', wide && 'max-w-prose')}>
          {service.capabilitiesSummary}
        </p>
      </div>
      <span className="inline-flex items-center gap-2 text-label-lg text-primary group-hover:text-tertiary">
        Explore Service <Icon name="arrow_forward" className="text-title-md" />
      </span>
    </TiltCard>
  )
}
