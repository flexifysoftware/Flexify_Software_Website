import { cn } from '@/utils/cn'
import Container from './Container'

const TONES = {
  surface: 'bg-surface', //               darkest page background
  low: 'bg-surface-container-low', //     slightly lighter band
  lowest: 'bg-surface-container-lowest',
}

/**
 * A full-width page section with the standard vertical spacing.
 * Sections usually alternate tone="surface" and tone="low".
 *
 *   <Section tone="low" containerClassName="flex flex-col gap-10">...</Section>
 */
export default function Section({
  tone = 'surface',
  bordered = true,
  className,
  containerClassName,
  children,
  ...props
}) {
  return (
    <section
      className={cn(
        'py-section-sm md:py-section-lg',
        TONES[tone],
        bordered && 'border-b border-outline-variant/60',
        className,
      )}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
