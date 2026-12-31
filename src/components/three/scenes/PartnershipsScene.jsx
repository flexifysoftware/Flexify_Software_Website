import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { followPointer, frameSpeed } from '../helpers'

/** Technology Partnerships: two linked rings (two teams) around a shared core. */
export default function PartnershipsScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.4, 5.4]}>
      <LinkedRings />
    </SceneCanvas>
  )
}

function LinkedRings() {
  const group = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const core = useRef()

  useFrame(({ pointer }, delta) => {
    const speed = frameSpeed(delta)
    ringA.current.rotation.z += 0.004 * speed
    ringB.current.rotation.z -= 0.004 * speed
    core.current.rotation.y += 0.008 * speed
    followPointer(group.current, pointer)
  })

  return (
    <group ref={group}>
      <mesh ref={ringA} position={[-0.5, 0, 0]} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[1.15, 0.04, 16, 64]} />
        <meshBasicMaterial color="#19C6E8" transparent opacity={0.85} />
      </mesh>
      <mesh ref={ringB} position={[0.5, 0, 0]} rotation={[0, 0.6, 0]}>
        <torusGeometry args={[1.15, 0.04, 16, 64]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={0.85} />
      </mesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshBasicMaterial color="#8FA8FF" wireframe transparent opacity={0.7} />
      </mesh>
    </group>
  )
}
