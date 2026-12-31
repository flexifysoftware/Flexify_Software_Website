import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { StudioLights } from '../SceneParts'

/** Product Engineering: floating screens — desktop panel, tablet and phone outline. */
export default function ProductEngineeringScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0, 5.5]}>
      <StudioLights ambient={0.8} />
      <DevicePanels />
    </SceneCanvas>
  )
}

function DevicePanels() {
  const group = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.9
    group.current.rotation.y = Math.sin(t * 0.6) * 0.35
    group.current.rotation.x = Math.cos(t * 0.5) * 0.15
  })

  return (
    <group ref={group}>
      <mesh>
        <boxGeometry args={[2.2, 1.4, 0.08]} />
        <meshPhysicalMaterial color="#102443" roughness={0.2} metalness={0.4} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.65, -0.35, 0.45]}>
        <boxGeometry args={[1.5, 1.0, 0.06]} />
        <meshPhysicalMaterial color="#168BFF" roughness={0.2} metalness={0.5} transparent opacity={0.65} />
      </mesh>
      <mesh position={[-0.95, 0.2, 0.65]}>
        <boxGeometry args={[0.75, 1.35, 0.06]} />
        <meshBasicMaterial color="#19C6E8" wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  )
}
