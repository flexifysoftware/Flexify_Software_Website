import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { Lines, Node } from '../SceneParts'
import { frameSpeed } from '../helpers'

/** AI Engineering: a neural network — 20 nodes linked to their close neighbours. */
export default function AiEngineeringScene() {
  return (
    <SceneCanvas cameraPosition={[0, 0, 5.8]}>
      <NeuralNetwork />
    </SceneCanvas>
  )
}

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

// 20 random points (a new pattern on every page load), linked when they are close together.
function buildNetwork() {
  const points = Array.from({ length: 20 }, () => [
    (Math.random() - 0.5) * 3.2,
    (Math.random() - 0.5) * 2.2,
    (Math.random() - 0.5) * 2.2,
  ])
  const pairs = []
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (distance(points[i], points[j]) < 1.6) pairs.push([points[i], points[j]])
    }
  }
  return { nodes: points, links: pairs }
}

const NETWORK = buildNetwork()

function NeuralNetwork() {
  const group = useRef()
  const { nodes, links } = NETWORK

  useFrame((_, delta) => {
    group.current.rotation.y += 0.004 * frameSpeed(delta)
  })

  return (
    <group ref={group}>
      {nodes.map((position, i) => (
        <Node key={i} position={position} radius={0.09} />
      ))}
      <Lines segments={links} color="#168BFF" opacity={0.5} />
    </group>
  )
}
