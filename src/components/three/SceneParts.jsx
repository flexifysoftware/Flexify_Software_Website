import { useMemo } from 'react'
import { AMBIENT_SCALE, LIGHT_SCALE } from './helpers'

/** A small glowing sphere (a "node" in network diagrams). */
export function Node({ position, color = '#19C6E8', radius = 0.11, segments = 12 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, segments, segments]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

/**
 * Straight lines between pairs of points.
 * `segments` = [[startPoint, endPoint], ...] where each point is [x, y, z].
 */
export function Lines({ segments, color = '#168BFF', opacity = 0.5 }) {
  const positions = useMemo(() => new Float32Array(segments.flat(2)), [segments])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  )
}

/** Soft white fill light + a cyan key light, used by most scenes. */
export function StudioLights({ ambient = 0.75 }) {
  return (
    <>
      <ambientLight color="#F5F8FF" intensity={ambient * AMBIENT_SCALE} />
      <pointLight color="#19C6E8" intensity={2.2 * LIGHT_SCALE} distance={18} decay={0} position={[3, 3, 4]} />
    </>
  )
}
