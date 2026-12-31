import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { Lines, Node } from '../SceneParts'
import { followPointer, frameSpeed } from '../helpers'

/** Careers: a connected team — five people linked to a shared center. */
export default function CareersScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.3, 5.4]}>
      <TeamNetwork />
    </SceneCanvas>
  )
}

const POINTS = [
  [0, 0.8, 0],
  [-1.3, 0.2, 0.4],
  [1.3, 0.2, -0.4],
  [-0.8, -0.9, -0.3],
  [0.8, -0.9, 0.3],
  [0, 0, 0],
]

const LINKS = [
  ...POINTS.slice(0, 5).map((point) => [POINTS[5], point]),
  [POINTS[1], POINTS[0]],
  [POINTS[0], POINTS[2]],
  [POINTS[3], POINTS[4]],
]

function TeamNetwork() {
  const group = useRef()

  useFrame(({ pointer }, delta) => {
    group.current.rotation.y += 0.004 * frameSpeed(delta)
    followPointer(group.current, pointer)
  })

  return (
    <group ref={group}>
      {POINTS.map((position, i) => (
        <Node key={i} position={position} color={i % 2 === 0 ? '#19C6E8' : '#168BFF'} />
      ))}
      <Lines segments={LINKS} color="#8FA8FF" opacity={0.55} />
    </group>
  )
}
