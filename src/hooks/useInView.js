import { useEffect, useRef, useState } from 'react'

/**
 * Tells you if an element is visible on screen.
 * Used to pause 3D animations that are scrolled out of view (saves battery).
 *
 *   const [ref, inView] = useInView()
 *   <div ref={ref}>...</div>
 */
export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}
