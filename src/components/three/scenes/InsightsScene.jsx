import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { Lines, Node } from '../SceneParts'
import { followPointer, frameSpeed } from '../helpers'

/** Insights: a knowledge graph — one central idea linked to five topics. */
export default function InsightsScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0.2, 5.4]}>
      <KnowledgeGraph />
    </SceneCanvas>
  )
}

const POINTS = [
  [0, 0, 0],
  [1.2, 0.7, 0.3],
  [-1.2, 0.5, -0.3],
  [0.9, -0.9, -0.4],
  [-0.9, -0.8, 0.5],
  [0, 1.3, -0.2],
]

const LINKS = [...POINTS.slice(1).map((point) => [POINTS[0], point]), [POINTS[1], POINTS[5]], [POINTS[2], POINTS[4]]]

const nodeColor = (index) => {
  if (index === 0) return '#19C6E8'
  return index % 2 === 0 ? '#8FA8FF' : '#168BFF'
}

function KnowledgeGraph() {
  const group = useRef()

  useFrame(({ pointer }, delta) => {
    group.current.rotation.y += 0.004 * frameSpeed(delta)
    followPointer(group.current, pointer)
  })

  return (
    <group ref={group}>
      {POINTS.map((position, i) => (
        <Node key={i} position={position} color={nodeColor(i)} />
      ))}
      <Lines segments={LINKS} color="#168BFF" opacity={0.5} />
    </group>
  )
}
