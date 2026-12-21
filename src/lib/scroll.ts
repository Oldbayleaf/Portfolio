import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SECTION_ORDER, registerScrollResolver, sceneState, type SectionId } from './state'

gsap.registerPlugin(ScrollTrigger)

/** Scroll positions (px) where each section sits mid-viewport. */
const anchors: number[] = new Array(SECTION_ORDER.length).fill(0)

/**
 * Recompute anchors from the live ScrollTrigger instances.
 * Runs on every ScrollTrigger refresh so pinning / resize stays accurate.
 */
export const rebuildAnchors = () => {
  const triggers = ScrollTrigger.getAll()
  SECTION_ORDER.forEach((id, i) => {
    const element = document.getElementById(id)
    if (!element) return
    const trigger = triggers.find((t) => t.trigger === element)
    if (!trigger) return
    anchors[i] = trigger.start + (trigger.end - trigger.start) * 0.45
  })
  // Guarantee a strictly increasing timeline so interpolation is well defined.
  for (let i = 1; i < anchors.length; i++) {
    if (anchors[i] <= anchors[i - 1]) anchors[i] = anchors[i - 1] + 1
  }
  updateFromScroll(window.scrollY)
}

/** Map an absolute scroll position to the continuous 0 → 4 story timeline. */
export const updateFromScroll = (scrollY: number) => {
  const last = anchors.length - 1
  if (scrollY <= anchors[0]) {
    sceneState.sectionFloat = 0
  } else if (scrollY >= anchors[last]) {
    sceneState.sectionFloat = last
  } else {
    let i = 0
    while (i < last - 1 && scrollY >= anchors[i + 1]) i++
    const span = Math.max(1, anchors[i + 1] - anchors[i])
    sceneState.sectionFloat = i + (scrollY - anchors[i]) / span
  }
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  sceneState.progress = Math.min(1, Math.max(0, scrollY / maxScroll))
  sceneState.activeSection = Math.round(sceneState.sectionFloat)
}

/** Section-local progress (0 → 1) for the dominant section. */
export const sectionLocalProgress = () => {
  const f = sceneState.sectionFloat
  return f - Math.floor(f)
}

/**
 * Creates marker ScrollTriggers for the non-pinned sections and wires the
 * refresh listener that keeps anchors in sync. The pinned `#work` trigger is
 * created by <ProjectShowcase />; `rebuildAnchors` discovers it by element id.
 */
export const initScrollSync = () => {
  const ctx = gsap.context(() => {
    // Pinned sections must scroll to their ScrollTrigger start; scrolling to
    // the (fixed) pinned element's static position would skip past the pin.
    registerScrollResolver((id: SectionId) => {
      const element = document.getElementById(id)
      if (!element) return null
      const pinned = ScrollTrigger.getAll().find((t) => t.trigger === element && t.pin)
      return pinned ? pinned.start : null
    })
    SECTION_ORDER.forEach((id) => {
      if (id === 'work') return // pinned trigger lives in ProjectShowcase
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: () => updateFromScroll(window.scrollY),
        onToggle: (self) => {
          if (self.isActive) sceneState.activeSection = SECTION_ORDER.indexOf(id)
        },
      })
    })
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        sceneState.progress = self.progress
      },
    })
    ScrollTrigger.addEventListener('refresh', rebuildAnchors)
    rebuildAnchors()
  })
  return () => {
    ScrollTrigger.removeEventListener('refresh', rebuildAnchors)
    ctx.revert()
  }
}
