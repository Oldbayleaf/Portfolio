import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lenis, registerLenis } from '../lib/state'

gsap.registerPlugin(ScrollTrigger)

/**
 * Smooth inertial scrolling wired into GSAP's ticker.
 *
 * Lenis drives native scroll, ScrollTrigger listens to Lenis's scroll events,
 * and GSAP's ticker drives Lenis's RAF — one shared clock, with
 * `lagSmoothing(0)` keeping scrubbed animations frame-accurate.
 *
 * While `active` is false (preloader) Lenis is stopped so the page is locked.
 */
export function useLenis(active: boolean) {
  useEffect(() => {
    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })
    registerLenis(instance)
    instance.stop()

    const onScroll = () => ScrollTrigger.update()
    instance.on('scroll', onScroll)

    const raf = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      instance.off('scroll', onScroll)
      instance.destroy()
      registerLenis(null)
    }
  }, [])

  useEffect(() => {
    const instance = lenis()
    if (!instance) return
    if (active) instance.start()
    else instance.stop()
  }, [active])
}
