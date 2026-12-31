import { cn } from '@/utils/cn'

/** Centers content with the design's max width (1280px) and side padding. */
export default function Container({ className, children }) {
  return <div className={cn('max-w-7xl mx-auto px-page-margin', className)}>{children}</div>
}
