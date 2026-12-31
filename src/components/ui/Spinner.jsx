import { cn } from '@/utils/cn'

/** Small loading circle. */
export default function Spinner({ className, label = 'Loading' }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        'inline-block w-5 h-5 rounded-full border-2 border-outline-variant border-t-tertiary animate-spin',
        className,
      )}
    />
  )
}
