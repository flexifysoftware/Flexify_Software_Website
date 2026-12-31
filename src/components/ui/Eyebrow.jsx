import { cn } from '@/utils/cn'

/** Small cyan mono label shown above headings: "CORE SERVICES" */
export default function Eyebrow({ className, children }) {
  return (
    <span className={cn('block font-label text-label-md text-tertiary uppercase tracking-wider', className)}>
      {children}
    </span>
  )
}
