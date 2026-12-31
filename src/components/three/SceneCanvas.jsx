import { Canvas } from '@react-three/fiber'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Shared WebGL canvas used by every 3D scene.
 *
 * - Same camera lens as the design (45° field of view).
 * - `flat` + `linear` + `legacy` turn off modern color processing, so the colors
 *   look exactly like the original three.js design.
 * - Stops animating when scrolled off-screen, and shows a still frame
 *   for visitors who prefer reduced motion.
 */
export default function SceneCanvas({ cameraPosition = [0, 0, 5.5], children }) {
  const [ref, inView] = useInView()
  const reducedMotion = useReducedMotion()

  let frameloop = 'always'
  if (reducedMotion) frameloop = 'demand'
  else if (!inView) frameloop = 'never'

  return (
    <div ref={ref} className="h-full w-full">
      <Canvas
        flat
        linear
        legacy
        dpr={[1, 2]}
        frameloop={frameloop}
        gl={{ alpha: true, antialias: true }}
        camera={{ fov: 45, near: 0.1, far: 100, position: cameraPosition, rotation: [0, 0, 0] }}
      >
        {children}
      </Canvas>
    </div>
  )
}
