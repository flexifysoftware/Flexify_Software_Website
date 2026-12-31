import Reveal from '@/components/ui/Reveal'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

/** Colored eyebrow + heading (+ optional text) at the top of a careers section. Rises into view. */
export default function CareersHeading({ eyebrow, accent = 'tertiary', title, description }) {
  return (
    <Reveal className="flex flex-col gap-3 max-w-2xl">
      <span className={cn('font-label text-label-md uppercase tracking-wider', accentText[accent])}>{eyebrow}</span>
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">{title}</h2>
      {description && <p className="text-body-md text-on-surface-variant">{description}</p>}
    </Reveal>
  )
}
