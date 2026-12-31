import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/utils/cn'

/**
 * Pop-up dialog with a dark blurred backdrop.
 * Closes on Escape, on backdrop click, and locks page scrolling while open.
 *
 *   <Modal open={!!project} onClose={() => setProject(null)} labelledBy="project-title">
 *     <h2 id="project-title">...</h2>
 *   </Modal>
 */
export default function Modal({ open, onClose, labelledBy, className, children }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div className="absolute inset-0 bg-scrim/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          'animate-surface-enter relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-lg bg-surface-container-low border border-outline-variant/70 p-6 md:p-8 flex flex-col gap-5 focus:outline-none',
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
