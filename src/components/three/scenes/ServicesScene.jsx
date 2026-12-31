import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { StudioLights } from '../SceneParts'
import { frameSpeed } from '../helpers'

/** Services: blue crystal (octahedron) inside a wireframe crystal. */
export default function ServicesScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0, 5.5]}>
      <StudioLights ambient={0.7} />
      <Crystal />
    </SceneCanvas>
  )
}

function Crystal() {
  const inner = useRef()
  const outer = useRef()

  useFrame((_, delta) => {
    const speed = frameSpeed(delta)
    inner.current.rotation.y += 0.005 * speed
    outer.current.rotation.y -= 0.0025 * speed
  })

  return (
    <group>
      <mesh ref={inner}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshPhysicalMaterial color="#145BDB" roughness={0.25} metalness={0.6} transparent opacity={0.85} />
      </mesh>
      <mesh ref={outer}>
        <octahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial color="#19C6E8" wireframe transparent opacity={0.3} />
      </mesh>
    </group>
  )
}
