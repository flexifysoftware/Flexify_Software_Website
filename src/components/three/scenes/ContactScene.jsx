import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { followPointer, frameSpeed } from '../helpers'

/** Contact: a signal knot around a small core — "let's connect". */
export default function ContactScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.2, 5.2]}>
      <SignalKnot />
    </SceneCanvas>
  )
}

function SignalKnot() {
  const group = useRef()
  const knot = useRef()
  const core = useRef()

  useFrame(({ pointer }, delta) => {
    const speed = frameSpeed(delta)
    knot.current.rotation.y += 0.004 * speed
    core.current.rotation.x -= 0.006 * speed
    followPointer(group.current, pointer)
  })

  return (
    <group ref={group}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1.05, 0.035, 96, 16]} />
        <meshBasicMaterial color="#19C6E8" wireframe transparent opacity={0.65} />
      </mesh>
      <mesh ref={core}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshBasicMaterial color="#168BFF" wireframe transparent opacity={0.85} />
      </mesh>
    </group>
  )
}
