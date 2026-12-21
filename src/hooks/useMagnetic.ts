import { useCallback, useEffect, useRef } from 'react'

/**
 * Magnetic pull: the element translates toward the cursor while hovered and
 * springs back to origin on leave. Pairs with the custom cursor ring, which
 * expands over anything matching `[data-magnetic]`.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T | null>(null)

  const onMove = useCallback(
    (event: React.PointerEvent) => {
      const el = ref.current
      if (!el || event.pointerType === 'touch') return
      const rect = el.getBoundingClientRect()
      const x = event.clientX - (rect.left + rect.width / 2)
      const y = event.clientY - (rect.top + rect.height / 2)
      el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
    },
    [strength],
  )

  const onLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
    el.style.transform = 'translate3d(0, 0, 0)'
    window.setTimeout(() => {
      if (el) el.style.transition = ''
    }, 600)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Ensure transform-driven hover states never fight the magnetic offset.
    el.style.willChange = 'transform'
    return () => {
      el.style.willChange = ''
    }
  }, [])

  return { ref, onPointerMove: onMove, onPointerLeave: onLeave }
}
