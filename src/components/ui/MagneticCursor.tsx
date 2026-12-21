import { useEffect, useRef, useState } from 'react'

/**
 * Custom cursor: an exact-position dot plus a trailing ring that eases behind
 * it. The ring expands and shifts to the indigo accent over interactive
 * targets (`[data-magnetic]`, links, buttons). Precise pointers only.
 */
export function MagneticCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const eased = { ...target }
    let raf = 0

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX
      target.y = event.clientY
      setVisible(true)
      const el = event.target as HTMLElement | null
      setActive(!!el?.closest('[data-magnetic], a, button, [role="button"]'))
    }
    const onLeave = () => setVisible(false)

    const tick = () => {
      eased.x += (target.x - eased.x) * 0.16
      eased.y += (target.y - eased.y) * 0.16
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        ref={ring}
        className={`absolute left-0 top-0 h-10 w-10 rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-outExpo ${
          active
            ? 'h-16 w-16 border-indigo/70 bg-indigo/10'
            : 'border-alabaster/30 bg-transparent'
        }`}
      />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-indigo-soft" />
    </div>
  )
}
