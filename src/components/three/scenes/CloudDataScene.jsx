import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { frameSpeed } from '../helpers'

/** Cloud & Data: three stacked data rings turning like a cloud cluster. */
export default function CloudDataScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.6, 5.8]}>
      <DataRings />
    </SceneCanvas>
  )
}

function DataRings() {
  const group = useRef()

  useFrame((_, delta) => {
    group.current.rotation.y += 0.005 * frameSpeed(delta)
  })

  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, (i - 1) * 0.45, 0]} rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[1.1 + i * 0.45, 0.03, 12, 64]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#19C6E8' : '#168BFF'} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  )
}
