import { useEffect, useRef, useState } from 'react'

/*
 * One IntersectionObserver is shared by every <Reveal> on the page, which is much
 * cheaper than one observer per element. `revealers` remembers, for each element,
 * the function that shows it.
 */
const revealers = new WeakMap()
let observer = null

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) revealers.get(entry.target)?.()
        }
      },
      {
        // The "seen" area is everything above a line 10% up from the bottom of the window:
        // - bottom -10%: an element starts animating once its top passes that line.
        // - top 99999px: the area also stretches far above the window, so elements the visitor
        //   has already scrolled past count as seen too (after a jump link, a fast scroll,
        //   or when the browser reopens the page halfway down). They never stay invisible.
        rootMargin: '99999px 0px -10% 0px',
      },
    )
  }
  return observer
}

const canObserve = typeof window !== 'undefined' && 'IntersectionObserver' in window

/**
 * Tells you when an element is scrolled into view for the first time.
 * It stays `true` after that, so the animation plays only once.
 * Used by <Reveal>; you normally don't need it directly.
 *
 *   const [ref, isRevealed] = useReveal()
 *   <div ref={ref}>...</div>
 */
export function useReveal() {
  const ref = useRef(null)
  // Very old browsers without IntersectionObserver simply show everything.
  const [isRevealed, setIsRevealed] = useState(!canObserve)

  useEffect(() => {
    const element = ref.current
    if (!element || !canObserve) return

    const io = getObserver()
    const stopWatching = () => {
      io.unobserve(element)
      revealers.delete(element)
    }

    revealers.set(element, () => {
      setIsRevealed(true)
      stopWatching()
    })
    io.observe(element)

    return stopWatching
  }, [])

  return [ref, isRevealed]
}
