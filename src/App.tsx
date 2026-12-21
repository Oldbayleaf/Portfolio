import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SceneCanvas } from './components/three/SceneCanvas'
import { Preloader } from './components/ui/Preloader'
import { Navbar } from './components/ui/Navbar'
import { Hero } from './components/ui/Hero'
import { BentoAbout } from './components/ui/BentoAbout'
import { ProjectShowcase } from './components/ui/ProjectShowcase'
import { Timeline } from './components/ui/Timeline'
import { Contact } from './components/ui/Contact'
import { CommandPalette } from './components/ui/CommandPalette'
import { MagneticCursor } from './components/ui/MagneticCursor'
import { Toaster } from './components/ui/Toaster'
import { useLenis } from './hooks/useLenis'
import { initScrollSync } from './lib/scroll'
import { sceneState } from './lib/state'

export default function App() {
  const [ready, setReady] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [container, setContainer] = useState<HTMLDivElement | null>(null)

  // Smooth scroll locked until the preloader hands over.
  useLenis(ready)

  // GSAP scroll-sync: section markers, anchors, refresh listener.
  useEffect(() => initScrollSync(), [])

  // Reflow ScrollTrigger once the page is released and webfonts have settled.
  useEffect(() => {
    if (!ready) return
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => undefined)
    const timer = window.setTimeout(refresh, 300)
    return () => window.clearTimeout(timer)
  }, [ready])

  // Pointer → normalized -1..1 for the 3D rig.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      sceneState.pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      sceneState.pointer.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Cmd/Ctrl + K toggles the command palette.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleReady = useCallback(() => setReady(true), [])

  return (
    <div ref={setContainer} className="relative min-h-screen bg-obsidian">
      {/* Fixed fullscreen WebGL canvas — DOM scrolls on top */}
      <SceneCanvas eventSource={container} />

      <div className="pointer-events-none relative z-10">
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <main className="pointer-events-none">
          <div className="pointer-events-auto">
            <Hero ready={ready} onOpenTerminal={() => setPaletteOpen(true)} />
          </div>
          <div className="pointer-events-auto">
            <BentoAbout />
          </div>
          <div className="pointer-events-auto">
            <ProjectShowcase />
          </div>
          <div className="pointer-events-auto">
            <Timeline />
          </div>
          <div className="pointer-events-auto">
            <Contact onOpenPalette={() => setPaletteOpen(true)} />
          </div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <Toaster />
      <MagneticCursor />
      <Preloader onReady={handleReady} />

      {/* Ambient grain overlay */}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.5]" />
    </div>
  )
}
