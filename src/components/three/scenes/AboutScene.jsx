import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { StudioLights } from '../SceneParts'
import { frameSpeed } from '../helpers'

/** About: "Company identity" — solid blue cube inside a turning wireframe cube. */
export default function AboutScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0, 5.5]}>
      <StudioLights ambient={0.75} />
      <IdentityCubes />
    </SceneCanvas>
  )
}

function IdentityCubes() {
  const inner = useRef()
  const outer = useRef()

  useFrame((_, delta) => {
    const speed = frameSpeed(delta)
    inner.current.rotation.y += 0.005 * speed
    inner.current.rotation.x += 0.003 * speed
    outer.current.rotation.y -= 0.003 * speed
  })

  return (
    <group>
      <mesh ref={inner}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshPhysicalMaterial color="#145BDB" roughness={0.2} metalness={0.6} transparent opacity={0.8} />
      </mesh>
      <mesh ref={outer}>
        <boxGeometry args={[2.1, 2.1, 2.1]} />
        <meshBasicMaterial color="#19C6E8" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  )
}
