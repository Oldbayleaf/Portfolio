import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { quality, sceneState } from '../../lib/state'

interface ParticleDatum {
  radius: number
  angle: number
  speed: number
  y: number
  phase: number
  scale: number
  rotSpeed: number
}

const PALETTE = ['#6366f1', '#818cf8', '#10b981', '#f4f4f6']
const WEIGHTS = [0.42, 0.18, 0.24, 0.16]

const pickColor = () => {
  const r = Math.random()
  let acc = 0
  for (let i = 0; i < PALETTE.length; i++) {
    acc += WEIGHTS[i]
    if (r <= acc) return PALETTE[i]
  }
  return PALETTE[0]
}

/**
 * The orbital "data particle" galaxy: an InstancedMesh of tiny shards in a
 * three-arm spiral disc. Instances orbit, bob and pulse per-frame; the whole
 * rig rotates with the scroll timeline so the contact section reveals the
 * full galaxy from a pulled-back camera.
 */
export function ParticleField() {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const group = useRef<THREE.Group>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const frameCount = useRef(0)
  const tint = useMemo(() => new THREE.Color('#ffffff'), [])

  const count = quality.particles

  const data = useMemo<ParticleDatum[]>(() => {
    const armCount = 3
    return Array.from({ length: count }, () => {
      const radius = 3.2 + Math.pow(Math.random(), 0.65) * 6.4
      const arm = Math.floor(Math.random() * armCount)
      const armAngle = (arm / armCount) * Math.PI * 2
      const twist = radius * 0.22 // spiral winding
      return {
        radius,
        angle: armAngle + twist + (Math.random() - 0.5) * 0.55,
        speed: (0.03 + 0.05 / (radius * 0.35)) * (Math.random() > 0.5 ? 1 : 0.92),
        y: (Math.random() - 0.5) * (1.1 + radius * 0.22),
        phase: Math.random() * Math.PI * 2,
        scale: 0.45 + Math.random() * 1.7,
        rotSpeed: 0.4 + Math.random() * 1.4,
      }
    })
  }, [count])

  useEffect(() => {
    const instanced = mesh.current
    if (!instanced) return
    const color = new THREE.Color()
    for (let i = 0; i < count; i++) {
      color.set(pickColor())
      instanced.setColorAt(i, color)
    }
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true

    return () => {
      instanced.geometry.dispose()
      ;(instanced.material as THREE.Material).dispose()
    }
  }, [count])

  useFrame((state) => {
    const instanced = mesh.current
    if (!instanced || !group.current) return

    // Mobile: update half as often — orbital motion stays smooth at 30 Hz.
    frameCount.current += 1
    if (quality.mobile && frameCount.current % 2 === 0) return

    const t = state.clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const d = data[i]
      const a = d.angle + t * d.speed
      dummy.position.set(
        Math.cos(a) * d.radius + Math.sin(t * 0.3 + d.phase) * 0.14,
        d.y + Math.sin(t * 0.6 + d.phase) * 0.2,
        Math.sin(a) * d.radius + Math.cos(t * 0.25 + d.phase) * 0.14,
      )
      dummy.rotation.set(t * d.rotSpeed, t * d.rotSpeed * 0.7, d.phase)
      dummy.scale.setScalar(d.scale * (0.75 + 0.25 * Math.sin(t * 1.4 + d.phase)))
      dummy.updateMatrix()
      instanced.setMatrixAt(i, dummy.matrix)
    }
    instanced.instanceMatrix.needsUpdate = true

    // Galaxy-wide rotation driven by the scroll timeline.
    group.current.rotation.y = t * 0.015 + sceneState.sectionFloat * 0.55

    // Gentle tint toward the active accent colour.
    const material = instanced.material as THREE.MeshBasicMaterial
    tint.copy(sceneState.accentTarget).lerp(new THREE.Color('#ffffff'), 0.7)
    material.color.lerp(tint, 0.03)
  })

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <octahedronGeometry args={[0.03, quality.particleDetail]} />
        <meshBasicMaterial
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  )
}
