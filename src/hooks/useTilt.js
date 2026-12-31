import { useCallback } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Small 3D tilt effect that follows the mouse (used by <TiltCard>).
 *
 *   const tilt = useTilt()
 *   <div {...tilt}>...</div>
 */
export function useTilt(strength = 4) {
  const reducedMotion = useReducedMotion()

  const onMouseMove = useCallback(
    (event) => {
      if (reducedMotion) return
      const card = event.currentTarget
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      card.style.transform = `perspective(900px) rotateX(${(-y * strength).toFixed(2)}deg) rotateY(${(x * strength).toFixed(2)}deg) translateY(-2px)`
    },
    [reducedMotion, strength],
  )

  const onMouseLeave = useCallback((event) => {
    event.currentTarget.style.transform = ''
  }, [])

  return { onMouseMove, onMouseLeave }
}
