import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import SceneCanvas from '../SceneCanvas'
import { Lines } from '../SceneParts'
import { followPointer, frameSpeed } from '../helpers'

// Node color for each technology category tab.
const CATEGORY_COLORS = {
  all: '#19C6E8',
  languages: '#19C6E8',
  frontend: '#168BFF',
  backend: '#8FA8FF',
  mobile: '#19C6E8',
  ai: '#8FA8FF',
  databases: '#168BFF',
  cloud: '#19C6E8',
  devops: '#168BFF',
}

/**
 * Technologies: a tech-stack constellation — 14 nodes wired to a central core.
 * Changing `activeCategory` recolors the nodes and gives the model a quick spin.
 */
export default function TechnologiesScene({ activeCategory = 'all' }) {
  return (
    <SceneCanvas cameraPosition={[0, 0.3, 5.5]}>
      <StackConstellation activeCategory={activeCategory} />
    </SceneCanvas>
  )
}

function StackConstellation({ activeCategory }) {
  const group = useRef()
  const core = useRef()
  const spinBoost = useRef(0)
  const color = CATEGORY_COLORS[activeCategory] || CATEGORY_COLORS.all

  // 14 points spread over a sphere, each linked to the center.
  const { nodes, links } = useMemo(() => {
    const count = 14
    const radius = 1.65
    const points = Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      return [
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi),
      ]
    })
    return { nodes: points, links: points.map((point) => [[0, 0, 0], point]) }
  }, [])

  useEffect(() => {
    spinBoost.current = 0.03 // quick spin whenever the category changes
  }, [activeCategory])

  useFrame(({ pointer }, delta) => {
    const speed = frameSpeed(delta)
    group.current.rotation.y += (0.004 + spinBoost.current) * speed
    spinBoost.current *= 0.92
    core.current.rotation.x += 0.005 * speed
    followPointer(group.current, pointer, { x: 0.35, y: 0.25, ease: 0.04 })
  })

  return (
    <group ref={group}>
      <mesh ref={core}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshBasicMaterial color="#168BFF" wireframe transparent opacity={0.75} />
      </mesh>
      {nodes.map((position, i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <Lines segments={links} color="#168BFF" opacity={0.4} />
    </group>
  )
}
