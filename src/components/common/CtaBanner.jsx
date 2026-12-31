import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { ROUTES } from '@/data/navigation'
import { cn } from '@/utils/cn'

/**
 * Call-to-action box: heading + text on the left, button on the right.
 *
 *   <CtaBanner
 *     title="Have an Idea? Let's Engineer It."
 *     description="Start a conversation with our engineering leads."
 *     actionLabel="Start a Project"
 *     actionIcon="arrow_forward"
 *   />
 *
 * size="lg" → large home-page version, size="md" → compact version.
 * It grows into view when scrolled to (see Reveal).
 */
export default function CtaBanner({
  title,
  description,
  actionLabel = "Let's Talk",
  actionTo = ROUTES.contact,
  actionIcon,
  size = 'lg',
  className,
}) {
  const isLarge = size === 'lg'

  return (
    <Reveal
      from="zoom"
      className={cn(
        'rounded-lg bg-surface-container-high border border-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-6',
        isLarge ? 'p-8 md:p-10' : 'p-8',
        className,
      )}
    >
      <div className={cn('flex flex-col', isLarge ? 'gap-2 max-w-xl' : 'gap-1')}>
        <h2
          className={cn(
            'font-headline text-on-surface',
            isLarge ? 'text-headline-lg-mobile md:text-headline-lg' : 'text-headline-md',
          )}
        >
          {title}
        </h2>
        {description && <p className="text-body-md text-on-surface-variant">{description}</p>}
      </div>
      <Button to={actionTo} size={isLarge ? 'lg' : 'md'} icon={actionIcon} className="shrink-0">
        {actionLabel}
      </Button>
    </Reveal>
  )
}
