import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useTheme } from '@/hooks/useTheme'
import SceneCanvas from '../SceneCanvas'
import { Node } from '../SceneParts'
import { AMBIENT_SCALE, frameSpeed, LIGHT_SCALE } from '../helpers'

/** Home hero: "3D Neural & Cloud Topology" — glowing core, wire shell, orbit ring and 18 nodes. */
export default function HeroScene() {
  const { isDay } = useTheme()

  return (
    <SceneCanvas cameraPosition={[0, 0, 7.2]}>
      <ambientLight color="#F5F8FF" intensity={0.7 * AMBIENT_SCALE} />
      <pointLight color="#19C6E8" intensity={2.4 * LIGHT_SCALE} distance={20} decay={0} position={[4, 3, 5]} />
      <pointLight color="#168BFF" intensity={2.2 * LIGHT_SCALE} distance={20} decay={0} position={[-4, -3, 4]} />
      <NeuralCore isDay={isDay} />
    </SceneCanvas>
  )
}

function NeuralCore({ isDay }) {
  const group = useRef()
  const core = useRef()
  const shell = useRef()
  const ring = useRef()
  const mouse = useWindowMouse()

  // 18 nodes spread evenly over a sphere (Fibonacci spiral).
  const nodes = useMemo(() => {
    const count = 18
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      return new Vector3().setFromSphericalCoords(2.2, phi, theta).toArray()
    })
  }, [])

  useFrame((_, delta) => {
    const speed = frameSpeed(delta)
    core.current.rotation.y += 0.003 * speed
    core.current.rotation.x += 0.0015 * speed
    shell.current.rotation.y -= 0.002 * speed
    ring.current.rotation.z += 0.0025 * speed
    // Whole model leans toward the mouse.
    group.current.rotation.y += (mouse.current.x - group.current.rotation.y) * 0.04
    group.current.rotation.x += (mouse.current.y - group.current.rotation.x) * 0.04
  })

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshPhysicalMaterial
          color="#145BDB"
          emissive={isDay ? '#168BFF' : '#07111F'}
          roughness={0.2}
          metalness={0.65}
          transparent
          opacity={0.85}
        />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial color="#19C6E8" wireframe transparent opacity={0.35} />
      </mesh>

      <mesh ref={ring} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.35, 0.025, 16, 80]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={0.65} />
      </mesh>

      {nodes.map((position, i) => (
        <Node key={i} position={position} radius={0.08} />
      ))}
    </group>
  )
}

/** Mouse position over the whole window (the hero reacts even outside the canvas). */
function useWindowMouse() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth - 0.5) * 0.7
      mouse.current.y = (event.clientY / window.innerHeight - 0.5) * 0.7
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return mouse
}
