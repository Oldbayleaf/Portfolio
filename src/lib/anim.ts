import * as THREE from 'three'

export const smoothstep = (t: number) => t * t * (3 - 2 * t)

/**
 * Maps the continuous story timeline `u` (0 → count-1) onto a segment:
 * which two keyframes to blend and the eased blend factor between them.
 */
export function sampleSegment(u: number, count: number): { i: number; j: number; t: number } {
  const clamped = Math.max(0, Math.min(u, count - 1))
  const i = Math.min(Math.floor(clamped), count - 2)
  const t = smoothstep(clamped - i)
  return { i, j: i + 1, t }
}

/** Frame-rate independent damping (Game Programming Gems 4 style). */
export const damp = (current: number, target: number, lambda: number, delta: number) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * delta))

export const dampVec3 = (current: THREE.Vector3, target: THREE.Vector3, lambda: number, delta: number) => {
  current.x = damp(current.x, target.x, lambda, delta)
  current.y = damp(current.y, target.y, lambda, delta)
  current.z = damp(current.z, target.z, lambda, delta)
  return current
}
