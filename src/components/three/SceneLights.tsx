import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { sceneState } from '../../lib/state'

/**
 * Lighting rig whose key/rim colours lerp toward the active accent colour —
 * hovering a project card shifts the whole scene's ambient mood.
 */
export function SceneLights() {
  const keyLight = useRef<THREE.PointLight>(null)
  const rimLight = useRef<THREE.PointLight>(null)
  const accent = useRef(new THREE.Color('#6366f1'))

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-2.5 * delta)
    accent.current.lerp(sceneState.accentTarget, k)
    sceneState.accent.copy(accent.current)
    if (keyLight.current) keyLight.current.color.copy(accent.current)
    if (rimLight.current) {
      // Rim keeps a complementary emerald cast that leans into the accent.
      rimLight.current.color.copy(accent.current).lerp(new THREE.Color('#10b981'), 0.55)
    }
  })

  return (
    <>
      <ambientLight intensity={0.45} color="#8b8ba7" />
      <directionalLight position={[0, 7, 9]} intensity={1.1} color="#f4f4f6" />
      <pointLight ref={keyLight} position={[4.5, 3, 4]} intensity={70} distance={40} decay={1.8} color="#6366f1" />
      <pointLight ref={rimLight} position={[-5.5, -2.5, -4]} intensity={45} distance={40} decay={1.8} color="#10b981" />
    </>
  )
}
