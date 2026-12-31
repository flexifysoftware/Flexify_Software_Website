import { cn } from '@/utils/cn'
import Eyebrow from './Eyebrow'
import Reveal from './Reveal'

/**
 * Eyebrow + big heading, with an optional link on the right.
 * It rises into view when scrolled to (see Reveal).
 *
 *   <SectionHeader
 *     eyebrow="Core Services"
 *     title="Five Specialized Engineering Practices."
 *     action={<TextLink to="/services">View All Services</TextLink>}
 *   />
 */
export default function SectionHeader({ eyebrow, title, description, action, className }) {
  const heading = (
    <div className="flex flex-col gap-2">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">{title}</h2>
      {description && (
        <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty mt-2">{description}</p>
      )}
    </div>
  )

  if (!action) return <Reveal className={cn('max-w-2xl', className)}>{heading}</Reveal>

  return (
    <Reveal className={cn('flex flex-col md:flex-row md:items-end justify-between gap-4', className)}>
      {heading}
      <div className="shrink-0">{action}</div>
    </Reveal>
  )
}
