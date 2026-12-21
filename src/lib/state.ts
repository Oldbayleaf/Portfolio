import * as THREE from 'three'
import type Lenis from 'lenis'

export type SectionId = 'index' | 'architecture' | 'work' | 'timeline' | 'contact'

export const SECTION_ORDER: SectionId[] = ['index', 'architecture', 'work', 'timeline', 'contact']

const isMobileViewport = (): boolean =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(max-width: 768px)').matches || navigator.maxTouchPoints > 1)

const mobile = isMobileViewport()

/**
 * Quality profile — reduced particle count, lighter transmission sampling and
 * disabled bloom on small / touch viewports.
 */
export const quality = {
  mobile,
  particles: mobile ? 520 : 1500,
  particleDetail: mobile ? 1 : 0, // octahedron detail
  icosahedronDetail: mobile ? 1 : 2,
  transmissionSamples: mobile ? 3 : 8,
  transmissionResolution: mobile ? 128 : 384,
  bloom: !mobile,
  antialias: !mobile,
}

/**
 * Mutable state shared between the DOM layer (Lenis / GSAP / React) and the
 * React Three Fiber render loop. Deliberately outside React so scroll writes
 * never trigger re-renders — the render loop simply reads it in `useFrame`.
 */
export const sceneState = {
  /** Overall page scroll progress, 0 → 1 */
  progress: 0,
  /** Continuous "story" position across the five sections, 0 → 4 */
  sectionFloat: 0,
  /** Index of the dominant section */
  activeSection: 0,
  /** Raw pointer, normalized to -1 → 1 */
  pointer: { x: 0, y: 0 },
  /** Pointer eased toward the target each frame */
  pointerSmooth: { x: 0, y: 0 },
  /** Entrance values written by the preloader's GSAP timeline */
  boot: { scale: 0, reveal: 0 },
  /** Accent colour the lights / particles lerp toward (project hover, sections) */
  accent: new THREE.Color('#6366f1'),
  accentTarget: new THREE.Color('#6366f1'),
  /** True once the preloader has handed over to the page */
  ready: false,
}

export const setAccent = (hex: string) => sceneState.accentTarget.set(hex)

/* ------------------------------------------------------------------ */
/* Lenis singleton — lets any module smooth-scroll without prop drilling */
/* ------------------------------------------------------------------ */

let lenisInstance: Lenis | null = null

export const registerLenis = (instance: Lenis | null) => {
  lenisInstance = instance
}

export const lenis = () => lenisInstance

/**
 * Optional scroll-target resolver (registered by the scroll layer) so
 * pinned sections resolve to their ScrollTrigger start instead of the
 * pinned element's static position.
 */
type ScrollResolver = (id: SectionId) => number | null
let scrollResolver: ScrollResolver | null = null

export const registerScrollResolver = (fn: ScrollResolver) => {
  scrollResolver = fn
}

export const scrollToSection = (id: SectionId, onComplete?: () => void) => {
  const element = document.getElementById(id)
  if (!element) return
  const resolved = scrollResolver?.(id)
  const target = resolved ?? element.getBoundingClientRect().top + window.scrollY
  console.debug('[nav]', id, 'resolved=', resolved, 'target=', target, 'lenis=', !!lenisInstance)
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) })
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' })
  }
  window.setTimeout(() => onComplete?.(), 1200)
}

/* ------------------------------------------------------------------ */
/* Minimal pub/sub toast bus                                            */
/* ------------------------------------------------------------------ */

export interface Toast {
  id: number
  message: string
  tone: 'default' | 'success'
}

let toastId = 0
const toastListeners = new Set<(toast: Toast) => void>()

export const toastBus = {
  push(message: string, tone: Toast['tone'] = 'default') {
    const toast: Toast = { id: ++toastId, message, tone }
    toastListeners.forEach((listener) => listener(toast))
  },
  subscribe(listener: (toast: Toast) => void) {
    toastListeners.add(listener)
    return () => {
      toastListeners.delete(listener)
    }
  },
}

export const EMAIL = '15morvenlobo@gmail.com'
export const PHONE = '+91 9137847471'

export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL)
    toastBus.push(`${EMAIL} copied to clipboard`, 'success')
  } catch {
    toastBus.push(`Copy failed — email: ${EMAIL}`)
  }
}

export const copyPhone = async () => {
  try {
    await navigator.clipboard.writeText(PHONE)
    toastBus.push(`${PHONE} copied to clipboard`, 'success')
  } catch {
    toastBus.push(`Copy failed — phone: ${PHONE}`)
  }
}
