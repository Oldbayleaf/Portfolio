import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { sceneState } from '../../lib/state'
import { damp, sampleSegment } from '../../lib/anim'

interface CameraKey {
  position: [number, number, number]
  look: [number, number, number]
}

/**
 * One pose per section along the story timeline:
 * 0 hero → 1 about (artifact slides left) → 2 work (dive through the field)
 * → 3 timeline (traverse) → 4 contact (pull back to the whole galaxy).
 */
const CAMERA_KEYS: CameraKey[] = [
  { position: [0, 0.1, 6.4], look: [0, 0, 0] },
  { position: [0, 0.3, 5.9], look: [-1.2, 0.1, 0] },
  { position: [0, 0, -4.5], look: [0, 0, -14] },
  { position: [3.0, 1.1, -10.5], look: [0.4, 0.4, -16] },
  { position: [0, 2.6, 13.5], look: [0, 0.3, 0] },
]

const tmpPos = new THREE.Vector3()
const tmpLook = new THREE.Vector3()

export function CameraRig() {
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0))

  useFrame(({ camera }, delta) => {
    const { i, j, t } = sampleSegment(sceneState.sectionFloat, CAMERA_KEYS.length)
    const a = CAMERA_KEYS[i]
    const b = CAMERA_KEYS[j]

    tmpPos.set(
      THREE.MathUtils.lerp(a.position[0], b.position[0], t),
      THREE.MathUtils.lerp(a.position[1], b.position[1], t),
      THREE.MathUtils.lerp(a.position[2], b.position[2], t),
    )
    tmpLook.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], t),
      THREE.MathUtils.lerp(a.look[1], b.look[1], t),
      THREE.MathUtils.lerp(a.look[2], b.look[2], t),
    )

    // Subtle parallax from the eased pointer.
    tmpPos.x += sceneState.pointerSmooth.x * 0.28
    tmpPos.y += sceneState.pointerSmooth.y * 0.2

    const lambda = 3.2
    camera.position.x = damp(camera.position.x, tmpPos.x, lambda, delta)
    camera.position.y = damp(camera.position.y, tmpPos.y, lambda, delta)
    camera.position.z = damp(camera.position.z, tmpPos.z, lambda, delta)

    lookTarget.current.x = damp(lookTarget.current.x, tmpLook.x, lambda, delta)
    lookTarget.current.y = damp(lookTarget.current.y, tmpLook.y, lambda, delta)
    lookTarget.current.z = damp(lookTarget.current.z, tmpLook.z, lambda, delta)
    camera.lookAt(lookTarget.current)
  })

  return null
}
