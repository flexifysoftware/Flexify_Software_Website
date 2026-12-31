import Icon from '@/components/ui/Icon'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

/** One industry: icon + name, description, and example use cases. */
export default function IndustryCard({ industry }) {
  return (
    <article className="h-full p-7 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Icon name={industry.icon} className={cn('text-title-lg', accentText[industry.accent])} />
        <h2 className="font-headline text-title-lg text-on-surface">{industry.name}</h2>
      </div>
      <p className="text-body-md text-on-surface-variant">{industry.description}</p>
      <p className="font-label text-label-md text-primary">Use Cases: {industry.useCases.join(' · ')}</p>
    </article>
  )
}
