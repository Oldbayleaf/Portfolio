import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import { quality, sceneState } from '../../lib/state'
import { damp, sampleSegment } from '../../lib/anim'

/**
 * Keyframes along the story timeline (one per section):
 * position, scale and "morph" (organic ↔ structured displacement).
 * About morphs the polyhedron into a calmer node-lattice-like state.
 */
const ARTIFACT_KEYS = [
  { position: [1.35, 0, 0] as const, scale: 1.0, morph: 1.0, spin: 0.16 },
  { position: [-2.15, 0.1, 0] as const, scale: 0.92, morph: 0.18, spin: 0.05 },
  { position: [0, 0, -8] as const, scale: 0.55, morph: 1.8, spin: 0.42 },
  { position: [2.2, 0.9, -14] as const, scale: 0.7, morph: 0.75, spin: 0.12 },
  { position: [0, 0.2, 0] as const, scale: 1.1, morph: 0.4, spin: 0.08 },
] as const

/** Cheap coherent displacement field built from summed sine products. */
const field = (x: number, y: number, z: number, t: number) =>
  (Math.sin(x * 1.7 + t) * Math.cos(y * 1.5 - t * 0.8) +
    0.6 * Math.sin(y * 2.6 + t * 0.6) * Math.cos(z * 2.2 + t * 0.4) +
    0.4 * Math.sin(z * 3.1 - t * 0.9)) /
  2

const tmpColor = new THREE.Color()

export function HeroArtifact() {
  const group = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const wire = useRef<THREE.MeshBasicMaterial>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const glass = useRef<THREE.Mesh>(null)

  const detail = quality.icosahedronDetail
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.35, detail), [detail])
  const base = useMemo(() => Float32Array.from(geometry.attributes.position.array as Float32Array), [geometry])

  useEffect(() => {
    return () => {
      geometry.dispose()
      wire.current?.dispose()
    }
  }, [geometry])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const { i, j, t: blend } = sampleSegment(sceneState.sectionFloat, ARTIFACT_KEYS.length)
    const a = ARTIFACT_KEYS[i]
    const b = ARTIFACT_KEYS[j]
    if (!group.current) return

    // --- scroll-driven transform -------------------------------------------
    const px = THREE.MathUtils.lerp(a.position[0], b.position[0], blend)
    const py = THREE.MathUtils.lerp(a.position[1], b.position[1], blend)
    const pz = THREE.MathUtils.lerp(a.position[2], b.position[2], blend)
    group.current.position.x = damp(group.current.position.x, px, 3, delta)
    group.current.position.y = damp(group.current.position.y, py, 3, delta)
    group.current.position.z = damp(group.current.position.z, pz, 3, delta)

    const targetScale = THREE.MathUtils.lerp(a.scale, b.scale, blend) * sceneState.boot.scale
    const s = damp(group.current.scale.x, targetScale, 5, delta)
    group.current.scale.setScalar(s)

    // --- pointer tilt (eased) -----------------------------------------------
    const pointer = sceneState.pointerSmooth
    group.current.rotation.x = damp(group.current.rotation.x, pointer.y * 0.45 + sceneState.sectionFloat * 0.06, 2.5, delta)
    group.current.rotation.y = damp(group.current.rotation.y, pointer.x * 0.6 - sceneState.sectionFloat * 0.22, 2.5, delta)

    // --- CPU vertex morph ----------------------------------------------------
    const morph = THREE.MathUtils.lerp(a.morph, b.morph, blend)
    const spin = THREE.MathUtils.lerp(a.spin, b.spin, blend)
    const positions = geometry.attributes.position as THREE.BufferAttribute
    const arr = positions.array as Float32Array
    const freq = 0.85 + morph * 0.55
    const amp = 0.045 + morph * 0.115
    for (let v = 0; v < arr.length; v += 3) {
      const bx = base[v] * freq
      const by = base[v + 1] * freq
      const bz = base[v + 2] * freq
      const n = field(bx, by, bz, t * 0.55)
      const d = 1 + n * amp
      arr[v] = base[v] * d
      arr[v + 1] = base[v + 1] * d
      arr[v + 2] = base[v + 2] * d
    }
    positions.needsUpdate = true
    geometry.computeVertexNormals()

    if (glass.current) glass.current.rotation.y += delta * spin
    if (core.current) {
      core.current.rotation.y -= delta * (spin + 0.1)
      core.current.scale.setScalar(0.9 + Math.sin(t * 1.6) * 0.06)
    }
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.11
      ringA.current.rotation.x = 1.1 + Math.sin(t * 0.3) * 0.12
    }
    if (ringB.current) {
      ringB.current.rotation.z -= delta * 0.07
      ringB.current.rotation.x = -0.7 + Math.cos(t * 0.25) * 0.1
    }

    // --- accent-reactive wireframe / rings -----------------------------------
    if (wire.current) {
      tmpColor.copy(sceneState.accentTarget)
      wire.current.color.lerp(tmpColor, 1 - Math.exp(-3 * delta))
    }
  })

  return (
    <group ref={group} scale={0.001}>
      {/* Glassmorphic faceted body — geometry morphs on the CPU each frame */}
      <mesh ref={glass} geometry={geometry}>
        <MeshTransmissionMaterial
          samples={quality.transmissionSamples}
          resolution={quality.transmissionResolution}
          transmission={0.95}
          thickness={0.55}
          roughness={0.14}
          chromaticAberration={0.35}
          distortion={0.35}
          distortionScale={0.4}
          temporalDistortion={0.12}
          ior={1.4}
          color="#c9cbff"
          attenuationDistance={2.4}
          attenuationColor="#6366f1"
        />
      </mesh>

      {/* Additive wireframe shell over the same displaced geometry */}
      <mesh geometry={geometry} scale={1.012}>
        <meshBasicMaterial
          ref={wire}
          wireframe
          transparent
          opacity={0.22}
          color="#6366f1"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Glowing nucleus */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* Orbital rings */}
      <mesh ref={ringA} rotation={[1.1, 0, 0]}>
        <torusGeometry args={[2.25, 0.008, 6, 160]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh ref={ringB} rotation={[-0.7, 0, 0]}>
        <torusGeometry args={[2.85, 0.006, 6, 160]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.38} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}
