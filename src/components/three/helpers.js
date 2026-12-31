// Small helpers shared by the 3D scenes.

/**
 * three.js now uses real-world light units. Multiplying the original design's
 * light values by these numbers keeps the same brightness as the Stitch design.
 */
export const AMBIENT_SCALE = Math.PI * 0.45
export const LIGHT_SCALE = Math.PI * 0.6

/** Animation speed factor: 1 at 60 fps, so motion looks the same on 120 Hz screens. */
export const frameSpeed = (delta) => Math.min(delta * 60, 3)

/**
 * Gently turns an object toward the mouse pointer.
 * `pointer` is R3F's pointer (-1 to 1 across the canvas).
 */
export function followPointer(object, pointer, { x = 0.3, y = 0.2, ease = 0.05 } = {}) {
  object.rotation.y += (pointer.x * x - object.rotation.y) * ease
  object.rotation.x += (-pointer.y * y - object.rotation.x) * ease
}
