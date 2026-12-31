import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

// The animation for each `from` value (the animations are in src/styles/index.css, section 3).
// `motion-safe:` means visitors who turned on "reduce motion" on their device
// simply see the content, with no animation.
// Sideways slides are for large screens only; on phones everything rises up,
// which suits the one-column layout.
const ANIMATIONS = {
  up: 'motion-safe:animate-reveal-up',
  left: 'motion-safe:animate-reveal-up motion-safe:lg:animate-reveal-left',
  right: 'motion-safe:animate-reveal-up motion-safe:lg:animate-reveal-right',
  zoom: 'motion-safe:animate-reveal-zoom',
  fade: 'motion-safe:animate-reveal-fade',
}

/**
 * Animates its content into view the first time the visitor scrolls to it.
 *
 *   <Reveal>...</Reveal>                       fades in and rises up (the default)
 *   <Reveal from="right">...</Reveal>          slides in from the right
 *   <Reveal from="zoom" delay={200}>...</Reveal>  grows in, 0.2 seconds later
 *   <Reveal as="li" className="...">...</Reveal>  renders an <li> instead of a <div>
 *
 * from    'up' (default), 'left', 'right', 'zoom' or 'fade'
 * delay   wait in milliseconds before starting. Give cards in a row 0, 100, 200…
 *         so they appear one after another.
 *
 * Tips
 * - Reveal renders a <div>. Inside a grid, put the grid classes (like `lg:col-span-2`)
 *   on the Reveal, and `h-full` on the card inside so cards keep equal heights.
 * - Don't use from="zoom" around a 3D scene: the scene would measure its size
 *   while it is still shrunk.
 */
export default function Reveal({ as: Tag = 'div', from = 'up', delay = 0, className, style, children, ...props }) {
  const [ref, isRevealed] = useReveal()

  return (
    <Tag
      ref={ref}
      className={cn(isRevealed ? ANIMATIONS[from] : 'motion-safe:opacity-0', className)}
      style={delay ? { ...style, animationDelay: `${delay}ms` } : style}
      {...props}
    >
      {children}
    </Tag>
  )
}
