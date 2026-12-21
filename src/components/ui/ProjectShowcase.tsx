import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects, type Project } from '../../lib/data'
import { setAccent } from '../../lib/state'

gsap.registerPlugin(ScrollTrigger)

function ProjectCard({ project }: { project: Project }) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const glareX = useTransform(rotateY, (v) => 50 + v * 3)
  const glareY = useTransform(rotateX, (v) => 50 - v * 3)
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, ${project.accent}1f, transparent 62%)`

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateX.set(py * -16)
    rotateY.set(px * 18)
  }

  const onPointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    setAccent('#6366f1')
  }

  return (
    <article
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerEnter={() => setAccent(project.accent)}
      style={{ perspective: 1100 }}
      className="w-[86vw] shrink-0 px-4 sm:w-[560px] sm:px-8"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-card group flex h-[460px] flex-col justify-between p-8 sm:h-[520px]"
      >
        {/* Accent glare that follows the tilt */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[1.25rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glare }}
        />

        <div className="relative z-[2]">
          <div className="flex items-start justify-between gap-6">
            <span className="font-mono text-5xl font-medium tabular-nums text-alabaster/10">
              {project.index}
            </span>
            <span
              className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ borderColor: `${project.accent}55`, color: project.accent }}
            >
              {project.status}
            </span>
          </div>

          <h3 className="mt-8 max-w-md font-display text-3xl font-bold leading-tight tracking-tight text-alabaster sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-alabaster/45">
            {project.subtitle}
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-alabaster/65">{project.summary}</p>
        </div>

        <div className="relative z-[2]">
          <div className="mb-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5 border-t border-white/[0.08] pt-5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-alabaster/70 transition-colors hover:text-alabaster"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
                style={{ color: project.accent }}
              >
                <ArrowUpRight className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </article>
  )
}

/**
 * Viewport 3 — pinned horizontal showcase. On desktop the track is pinned and
 * scrubbed horizontally by ScrollTrigger (sharing the Lenis/GSAP clock); on
 * mobile it degrades to a vertical stack. The marker ScrollTrigger it creates
 * keeps the global scroll timeline accurate in both modes.
 */
export function ProjectShowcase() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 769px)', () => {
      const trackEl = track.current
      const sectionEl = section.current
      if (!trackEl || !sectionEl) return

      const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth)
      const tween = gsap.to(trackEl, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    mm.add('(max-width: 768px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: section.current!,
        start: 'top bottom',
        end: 'bottom top',
      })
      return () => trigger.kill()
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="work" ref={section} className="relative overflow-hidden py-24 md:h-screen md:py-0">
      <div
        ref={track}
        className="flex flex-col gap-10 md:h-screen md:w-max md:flex-row md:items-center md:gap-0 md:pl-16"
      >
        <header className="w-full shrink-0 px-6 sm:px-10 md:w-[520px] md:px-0 lg:pl-8">
          <span className="eyebrow">03 / Selected Works</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tighter2 text-alabaster sm:text-6xl">
            Projects with
            <br />
            <span className="text-gradient">real architecture.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-alabaster/55">
            Four builds across AI verification, marketplaces, health-tech and civic-tech —
            from deepfake detection to UGC analytics. Hover a card to shift the scene's lighting
            to its accent.
          </p>
          <div className="mt-8 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-alabaster/35 md:flex">
            <span className="h-px w-12 bg-indigo/60" />
            Scroll to traverse →
          </div>
        </header>

        {projects.map((project) => (
          <ProjectCard key={project.index} project={project} />
        ))}

        <div className="flex w-full shrink-0 items-center px-6 sm:px-10 md:w-[420px] md:px-0">
          <button
            onClick={() => setAccent('#6366f1')}
            data-magnetic
            className="glass-card group flex items-center gap-4 p-7 text-left transition-transform duration-500 ease-outExpo hover:-translate-y-1"
          >
            <div>
              <div className="font-display text-2xl font-bold tracking-tight text-alabaster">
                More on GitHub
              </div>
              <p className="mt-2 max-w-xs text-sm text-alabaster/55">
                Experiments, pipelines and open-source contributions live in the lab.
              </p>
            </div>
            <ArrowUpRight className="h-6 w-6 text-indigo-soft transition-transform duration-500 ease-outExpo group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  )
}
