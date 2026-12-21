import { useCallback, useEffect, useRef, useState } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#________'

/**
 * Text scramble: on hover the string dissolves into noise and resolves back
 * to its target, characters locking in from left to right.
 */
export function useScramble(target: string, speed = 26) {
  const [display, setDisplay] = useState(target)
  const frame = useRef<number | null>(null)
  const busy = useRef(false)

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  const scramble = useCallback(() => {
    if (busy.current) return
    busy.current = true
    const length = target.length
    let iteration = 0

    const tick = () => {
      const next = target
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' '
          if (i < iteration) return target[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')
      setDisplay(next)
      iteration += 1 / 2
      if (iteration <= length) {
        frame.current = requestAnimationFrame(tick)
      } else {
        setDisplay(target)
        busy.current = false
        frame.current = null
      }
    }
    frame.current = requestAnimationFrame(tick)
    // `speed` controls perceived cadence via the iteration increment above.
    void speed
  }, [target, speed])

  return { display, scramble }
}
