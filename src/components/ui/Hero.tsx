import { motion } from 'framer-motion'
import { ArrowDownRight, Terminal } from 'lucide-react'
import { scrollToSection } from '../../lib/state'
import { useMagnetic } from '../../hooks/useMagnetic'

const line = {
  hidden: { y: '115%' },
  show: (i: number) => ({
    y: '0%',
    transition: { duration: 1, delay: 0.12 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.45 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

function MagneticButton({
  label,
  icon,
  onClick,
  variant,
}: {
  label: string
  icon: React.ReactNode
  onClick: () => void
  variant: 'primary' | 'ghost'
}) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic<HTMLButtonElement>(0.35)

  return (
    <button
      ref={ref}
      data-magnetic
      onClick={onClick}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-300 ${
        variant === 'primary'
          ? 'bg-indigo text-obsidian hover:bg-indigo-soft'
          : 'border border-white/12 bg-white/[0.03] text-alabaster backdrop-blur-md hover:border-indigo/60'
      }`}
    >
      <span className="relative z-10">{label}</span>
      <span className="relative z-10 transition-transform duration-500 ease-outExpo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon}
      </span>
    </button>
  )
}

interface HeroProps {
  ready: boolean
  onOpenTerminal: () => void
}

/** Viewport 1 — kinetic intro over the procedural centerpiece. */
export function Hero({ ready, onOpenTerminal }: HeroProps) {
  return (
    <section id="index" className="relative flex min-h-screen items-center px-6 pb-24 pt-36 sm:px-10 lg:px-16">
      <div className="w-full max-w-[1400px]">
        {/* Availability + coordinates strip */}
        <motion.div
          custom={0}
          variants={fade}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          <span className="eyebrow">Portfolio — Vol. 2026</span>
          <span className="hidden font-mono text-[11px] tracking-[0.24em] text-alabaster/35 sm:inline">
            19.2183° N / 72.9781° E — THANE WEST, IN
          </span>
        </motion.div>

        {/* Oversized kinetic typography */}
        <h1 className="font-display font-bold leading-[0.86] tracking-tighter2 text-alabaster">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span custom={0} variants={line} initial="hidden" animate={ready ? 'show' : 'hidden'} className="block text-[17vw] sm:text-[13vw] lg:text-[10.5vw]">
              MORVEN
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span custom={1} variants={line} initial="hidden" animate={ready ? 'show' : 'hidden'} className="block text-[17vw] text-gradient sm:text-[13vw] lg:text-[10.5vw]">
              LOBO
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <motion.p
            custom={0}
            variants={fade}
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
            className="max-w-xl text-lg leading-relaxed text-alabaster/70 lg:col-span-6"
          >
            B.Tech Computer Science &amp; Engineering (Sustainability Minor) at FCRCE, Mumbai —
            full-stack developer and AI Prompt Engineering Intern at InAmigos Foundation, building
            AI verification, health-tech and civic-tech products with React, FastAPI and Python.
          </motion.p>

          <motion.div
            custom={1}
            variants={fade}
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
            className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end"
          >
            <div className="flex flex-wrap gap-4">
              <MagneticButton
                label="Explore Selected Works"
                icon={<ArrowDownRight className="h-4 w-4" />}
                variant="primary"
                onClick={() => scrollToSection('work')}
              />
              <MagneticButton
                label="Interactive Terminal / Contact"
                icon={<Terminal className="h-4 w-4" />}
                variant="ghost"
                onClick={onOpenTerminal}
              />
            </div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-alabaster/35">
              REACT · TYPESCRIPT · PYTHON · FASTAPI · LANGGRAPH · POSTGRESQL
            </span>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        custom={2}
        variants={fade}
        initial="hidden"
        animate={ready ? 'show' : 'hidden'}
        className="absolute bottom-8 left-6 flex items-center gap-3 sm:left-10 lg:left-16"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-alabaster/40">Scroll</span>
        <span className="h-px w-16 bg-gradient-to-r from-indigo/70 to-transparent" />
      </motion.div>
    </section>
  )
}
