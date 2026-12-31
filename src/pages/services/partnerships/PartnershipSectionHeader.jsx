import Reveal from '@/components/ui/Reveal'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

/** Small colored label + heading used by the sections of the Partnerships page. Rises into view. */
export default function PartnershipSectionHeader({ eyebrow, title, accent = 'tertiary' }) {
  return (
    <Reveal className="flex flex-col gap-3 max-w-2xl">
      <span className={cn('font-label text-label-md uppercase tracking-wider', accentText[accent])}>{eyebrow}</span>
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">{title}</h2>
    </Reveal>
  )
}
