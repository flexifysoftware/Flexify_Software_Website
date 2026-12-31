import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { followPointer, frameSpeed } from '../helpers'

/** Portfolio: three stacked project "screens" in wireframe. */
export default function PortfolioScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.3, 5.4]}>
      <ProjectStack />
    </SceneCanvas>
  )
}

const SCREEN_COLORS = ['#19C6E8', '#168BFF', '#8FA8FF']

function ProjectStack() {
  const group = useRef()

  useFrame(({ pointer }, delta) => {
    group.current.rotation.y += 0.004 * frameSpeed(delta)
    followPointer(group.current, pointer)
  })

  return (
    <group ref={group}>
      {SCREEN_COLORS.map((color, i) => (
        <mesh key={color} position={[(i - 1) * 0.45, (i - 1) * 0.25, -i * 0.55]} rotation={[0, -0.28, 0]}>
          <boxGeometry args={[1.7, 1.1, 0.08]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  )
}
