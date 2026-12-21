import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Award, Code2, GraduationCap, Megaphone, Users } from 'lucide-react'
import { milestones, type Milestone } from '../../lib/data'

const ICONS = {
  megaphone: Megaphone,
  code: Code2,
  graduation: GraduationCap,
  users: Users,
  award: Award,
} as const

function MilestoneItem({ milestone, index }: { milestone: Milestone; index: number }) {
  const Icon = ICONS[milestone.icon]

  return (
    <motion.article
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card group relative p-7 transition-transform duration-500 ease-outExpo hover:-translate-y-1"
    >
      <div className="relative z-[2] flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-indigo-soft">
              <Icon className="h-4 w-4" strokeWidth={2} />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-alabaster/45">
              {milestone.period}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-alabaster">
            {milestone.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-cyber/80">
            {milestone.org}
          </p>
        </div>

        <span className="font-mono text-4xl font-medium tabular-nums text-alabaster/10">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <p className="relative z-[2] mt-5 max-w-xl text-sm leading-relaxed text-alabaster/65">
        {milestone.body}
      </p>

      <div className="relative z-[2] mt-6 flex flex-wrap items-center gap-2">
        {milestone.tags.map((tag) => (
          <span key={tag} className="pill">
            {tag}
          </span>
        ))}
        {milestone.link && (
          <a
            href={milestone.link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="pill inline-flex items-center gap-1.5 border-indigo/40 text-indigo-soft transition-colors hover:border-indigo hover:text-alabaster"
          >
            {milestone.link.label} ↗
          </a>
        )}
      </div>
    </motion.article>
  )
}

/**
 * Viewport 4 — experience timeline. A glowing SVG spline draws itself
 * downward as the section scrolls, with a light head travelling along it.
 */
export function Timeline() {
  const container = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start 0.8', 'end 0.65'],
  })
  const eased = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  const headTop = useTransform(eased, (v) => `${v * 100}%`)

  return (
    <section id="timeline" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1100px]">
        <motion.header
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="eyebrow">04 / Experience & Leadership</span>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tighter2 text-alabaster sm:text-6xl">
            Milestones beyond the <span className="text-gradient">code</span>.
          </h2>
        </motion.header>

        <div ref={container} className="relative pl-10 sm:pl-16">
          {/* Self-drawing glowing spline */}
          <svg
            aria-hidden
            className="absolute left-0 top-0 h-full w-10 sm:w-14"
            viewBox="0 0 40 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id="spline-gradient" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <path
              d="M20 0 C 36 140, 4 260, 20 400 C 36 540, 4 660, 20 800 C 32 900, 16 950, 20 1000"
              stroke="rgba(244,244,246,0.08)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d="M20 0 C 36 140, 4 260, 20 400 C 36 540, 4 660, 20 800 C 32 900, 16 950, 20 1000"
              stroke="url(#spline-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: eased }}
            />
          </svg>

          {/* Travelling light head */}
          <motion.div
            aria-hidden
            style={{ top: headTop }}
            className="absolute left-[9px] z-[3] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber shadow-[0_0_18px_4px_rgba(16,185,129,0.55)] sm:left-[13px]"
          />

          <div className="flex flex-col gap-6">
            {milestones.map((milestone, index) => (
              <MilestoneItem key={milestone.title} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
