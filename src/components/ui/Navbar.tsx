import { useEffect, useState } from 'react'
import { Command } from 'lucide-react'
import { navLinks } from '../../lib/data'
import { scrollToSection, type SectionId } from '../../lib/state'
import { useMagnetic } from '../../hooks/useMagnetic'
import { useScramble } from '../../hooks/useScramble'

const istFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

function NavLink({ id, label }: { id: string; label: string }) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic<HTMLAnchorElement>(0.4)
  const { display, scramble } = useScramble(label)

  return (
    <a
      ref={ref}
      href={`#${id}`}
      data-magnetic
      onPointerEnter={scramble}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={(event) => {
        event.preventDefault()
        scrollToSection(id as SectionId)
      }}
      className="relative font-mono text-[11px] uppercase tracking-[0.28em] text-alabaster/60 transition-colors duration-300 hover:text-alabaster"
    >
      {display}
    </a>
  )
}

interface NavbarProps {
  onOpenPalette: () => void
}

/** Fixed glass navbar: logo, live IST clock, availability badge, magnetic links. */
export function Navbar({ onOpenPalette }: NavbarProps) {
  const [time, setTime] = useState(() => istFormatter.format(new Date()))

  useEffect(() => {
    const timer = window.setInterval(() => setTime(istFormatter.format(new Date())), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 sm:pt-6">
      <nav className="glass-card pointer-events-auto mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3">
        <a
          href="#index"
          onClick={(event) => {
            event.preventDefault()
            scrollToSection('index')
          }}
          className="font-display text-lg font-bold tracking-tighter2 text-alabaster"
          data-magnetic
        >
          ML<span className="text-indigo-soft">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.id} {...link} />
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-2 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-cyber" />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/55">
              Open to internships · Class of 2028
            </span>
          </div>

          <div className="hidden font-mono text-[11px] tabular-nums tracking-[0.18em] text-alabaster/50 sm:block">
            IST {time} <span className="text-alabaster/30">GMT+5:30</span>
          </div>

          <button
            onClick={onOpenPalette}
            data-magnetic
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/70 transition-colors duration-300 hover:border-indigo/50 hover:text-alabaster"
          >
            <Command className="h-3 w-3" />
            K
          </button>
        </div>
      </nav>
    </header>
  )
}
