import { cn } from '@/utils/cn'

/** Glass pill with a glowing dot: "● AI-Native Software. Built to Scale." */
export default function Badge({ className, children }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-container/80 border border-outline-variant w-fit backdrop-blur-md',
        className,
      )}
    >
      <span className="w-2 h-2 rounded-full bg-tertiary" aria-hidden="true" />
      <span className="font-label text-label-md text-tertiary">{children}</span>
    </div>
  )
}
