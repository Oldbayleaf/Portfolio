import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { sceneState } from '../../lib/state'

/**
 * Preloader: monospace 00% → 100% counter bottom-right, then a staggered
 * curtain reveal. On completion the 3D artifact's entrance scale is tweened
 * from 0 with an elastic ease and `onReady` releases the page.
 */
export function Preloader({ onReady }: { onReady: () => void }) {
  const [count, setCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLDivElement>(null)
  const curtainA = useRef<HTMLDivElement>(null)
  const curtainB = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Self-heal: if the entrance already ran (e.g. a Fast Refresh remount
    // reverted the tween's recorded start value), restore the final state.
    if (finished) sceneState.boot.scale = 1
  }, [finished])

  useEffect(() => {
    // On Fast Refresh remount React can preserve `finished` state, so the
    // component may render null with detached refs — skip in that case.
    if (!counter.current || !curtainA.current || !curtainB.current) return

    const ctx = gsap.context(() => {
      const proxy = { value: 0 }
      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } })

      tl.to(proxy, {
        value: 100,
        duration: 1.9,
        ease: 'power2.inOut',
        onUpdate: () => setCount(Math.round(proxy.value)),
      })
      tl.to(counter.current, { opacity: 0, y: -16, duration: 0.4, ease: 'power2.in' }, '+=0.1')
      tl.to(
        [curtainA.current, curtainB.current],
        { yPercent: -100, duration: 1.1, stagger: 0.09, ease: 'expo.inOut' },
        '<0.05',
      )
      tl.to(sceneState.boot, { scale: 1, duration: 1.9, ease: 'elastic.out(1, 0.5)' }, '-=0.85')
      tl.to(sceneState.boot, { reveal: 1, duration: 0.5, ease: 'power2.out' }, '<')
      tl.add(() => {
        sceneState.ready = true
        setFinished(true)
        onReady()
      }, '-=0.5')
    }, root)

    return () => ctx.revert()
  }, [onReady])

  if (finished) return null

  return (
    <div ref={root} className="fixed inset-0 z-[90]">
      <div ref={curtainA} className="absolute inset-x-0 top-0 h-1/2 bg-obsidian" />
      <div ref={curtainB} className="absolute inset-x-0 bottom-0 h-1/2 bg-obsidian" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="font-display text-2xl font-semibold tracking-tighter2 text-alabaster/90 sm:text-4xl">
          <span className="text-gradient">M</span>
          <span className="text-alabaster/30">/</span>
          <span className="text-gradient">L</span>
        </div>
      </div>

      <div
        ref={counter}
        className="absolute bottom-8 right-8 font-mono text-5xl font-medium tabular-nums text-alabaster sm:text-7xl"
      >
        {String(count).padStart(3, '0')}
        <span className="ml-1 align-top text-base text-indigo-soft">%</span>
      </div>

      <div className="absolute bottom-10 left-8 font-mono text-[10px] uppercase tracking-[0.35em] text-alabaster/40">
        Initializing experience
      </div>
    </div>
  )
}
