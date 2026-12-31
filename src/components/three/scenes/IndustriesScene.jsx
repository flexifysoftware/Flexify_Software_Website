import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { Node } from '../SceneParts'
import { followPointer, frameSpeed } from '../helpers'

/** Industries: wireframe globe with 10 orbiting industry nodes. */
export default function IndustriesScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.2, 5.2]}>
      <IndustryGlobe />
    </SceneCanvas>
  )
}

const ORBIT_NODES = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2
  return [Math.cos(angle) * 1.75, Math.sin(angle * 2) * 0.55, Math.sin(angle) * 1.75]
})

function IndustryGlobe() {
  const group = useRef()
  const globe = useRef()

  useFrame(({ pointer }, delta) => {
    const speed = frameSpeed(delta)
    group.current.rotation.y += 0.004 * speed
    globe.current.rotation.x += 0.002 * speed
    followPointer(group.current, pointer, { ease: 0.04 })
  })

  return (
    <group ref={group}>
      <mesh ref={globe}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#168BFF" wireframe transparent opacity={0.45} />
      </mesh>
      {ORBIT_NODES.map((position, i) => (
        <Node key={i} position={position} radius={0.08} segments={10} />
      ))}
    </group>
  )
}
