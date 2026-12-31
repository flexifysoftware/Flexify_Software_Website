import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { StudioLights } from '../SceneParts'
import { frameSpeed } from '../helpers'

/** Enterprise Engineering: a central system hub with six connected service modules. */
export default function EnterpriseScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0, 5.8]}>
      <StudioLights ambient={0.8} />
      <SystemHub />
    </SceneCanvas>
  )
}

const MODULES = Array.from({ length: 6 }, (_, i) => {
  const angle = (i / 6) * Math.PI * 2
  return [Math.cos(angle) * 1.9, Math.sin(angle * 2) * 0.45, Math.sin(angle) * 1.9]
})

function SystemHub() {
  const group = useRef()

  useFrame((_, delta) => {
    group.current.rotation.y += 0.004 * frameSpeed(delta)
  })

  return (
    <group ref={group}>
      <mesh>
        <dodecahedronGeometry args={[0.85, 0]} />
        <meshPhysicalMaterial color="#145BDB" roughness={0.25} metalness={0.6} />
      </mesh>
      {MODULES.map((position, i) => (
        <mesh key={i} position={position}>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshBasicMaterial color="#19C6E8" wireframe />
        </mesh>
      ))}
    </group>
  )
}
