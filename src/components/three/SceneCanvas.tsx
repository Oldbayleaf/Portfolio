import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing'
import { CameraRig } from './CameraRig'
import { HeroArtifact } from './HeroArtifact'
import { ParticleField } from './ParticleField'
import { SceneLights } from './SceneLights'
import { quality } from '../../lib/state'

const webglSupported = () => {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

interface SceneCanvasProps {
  /** DOM element that owns pointer events for the 3D scene. */
  eventSource: HTMLElement | null
}

/**
 * The single fixed fullscreen canvas. DOM sections scroll on top (z-10);
 * pointer events are sourced from the app container so the scene still
 * receives hovers/moves through the overlaying content.
 */
export function SceneCanvas({ eventSource }: SceneCanvasProps) {
  const [supported] = useState(webglSupported)

  useEffect(() => {
    if (!supported) {
      // eslint-disable-next-line no-console
      console.warn('[SceneCanvas] WebGL unavailable — falling back to static gradient.')
    }
  }, [supported])

  if (!supported) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(120%_90%_at_75%_20%,rgba(99,102,241,0.22),transparent_55%),radial-gradient(90%_80%_at_15%_85%,rgba(16,185,129,0.16),transparent_60%)]"
      />
    )
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 2]}
        frameloop="always"
        gl={{
          antialias: quality.antialias,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        camera={{ fov: 42, position: [0, 0.1, 6.4], near: 0.1, far: 160 }}
        eventSource={eventSource ?? undefined}
        eventPrefix="client"
      >
        <color attach="background" args={['#060609']} />
        <fog attach="fog" args={['#060609', 9, 30]} />

        <Suspense fallback={null}>
          <SceneLights />

          {/* Procedural studio environment — Lightformers only, no external HDR. */}
          <Environment resolution={quality.transmissionResolution} frames={1}>
            <Lightformer form="rect" intensity={2.4} color="#6366f1" position={[4, 2, 3]} scale={[5, 5, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={1.6} color="#10b981" position={[-4, -1, 2]} scale={[4, 6, 1]} target={[0, 0, 0]} />
            <Lightformer form="circle" intensity={3} color="#f4f4f6" position={[0, 5, -3]} scale={[3, 3, 1]} target={[0, 0, 0]} />
          </Environment>

          <HeroArtifact />
          <ParticleField />
        </Suspense>

        <CameraRig />

        {quality.bloom && (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom intensity={1.15} luminanceThreshold={0.18} luminanceSmoothing={0.28} mipmapBlur />
            <Vignette darkness={0.55} offset={0.28} />
            <Noise premultiply opacity={0.045} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}
