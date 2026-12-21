import { motion } from 'framer-motion'
import { Check, Copy, Github, Globe, Linkedin, Mail, Phone, Terminal } from 'lucide-react'
import { copyEmail, EMAIL, PHONE, scrollToSection } from '../../lib/state'
import { socials } from '../../lib/data'
import { useMagnetic } from '../../hooks/useMagnetic'

interface ContactProps {
  onOpenPalette: () => void
}

/** Viewport 5 — magnetic call to action over the pulled-back particle galaxy. */
export function Contact({ onOpenPalette }: ContactProps) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic<HTMLDivElement>(0.12)

  return (
    <section id="contact" className="relative flex min-h-screen flex-col justify-between px-6 pb-10 pt-28 sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow"
        >
          05 / Contact
        </motion.span>

        <motion.h2
          ref={ref}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          data-magnetic
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-5xl font-display text-5xl font-bold leading-[0.95] tracking-tighter2 text-alabaster sm:text-7xl lg:text-8xl"
        >
          Let&apos;s build something <span className="text-gradient">extraordinary</span>.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col items-center gap-6"
        >
          <button
            onClick={copyEmail}
            data-magnetic
            className="group flex items-center gap-4 rounded-full border border-white/12 bg-white/[0.04] px-7 py-4 font-mono text-sm tracking-wide text-alabaster backdrop-blur-md transition-colors duration-300 hover:border-cyber/60"
          >
            <Mail className="h-4 w-4 text-cyber" />
            <span>{EMAIL}</span>
            <Copy className="h-4 w-4 text-alabaster/40 transition-transform duration-300 group-hover:scale-110" />
          </button>

          <a
            href={`tel:${PHONE.replace(/\s/g, '')}`}
            data-magnetic
            className="group flex items-center gap-4 rounded-full border border-white/12 bg-white/[0.04] px-7 py-4 font-mono text-sm tracking-wide text-alabaster backdrop-blur-md transition-colors duration-300 hover:border-indigo/60"
          >
            <Phone className="h-4 w-4 text-indigo-soft" />
            <span>{PHONE}</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                data-magnetic
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-alabaster/70 transition-colors duration-300 hover:border-indigo/60 hover:text-alabaster"
              >
                {social.label === 'GitHub' ? (
                  <Github className="h-4 w-4" />
                ) : social.label === 'LinkedIn' ? (
                  <Linkedin className="h-4 w-4" />
                ) : (
                  <Globe className="h-4 w-4" />
                )}
                {social.label}
              </a>
            ))}
            <button
              onClick={onOpenPalette}
              data-magnetic
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-alabaster/70 transition-colors duration-300 hover:border-indigo/60 hover:text-alabaster"
            >
              <Terminal className="h-4 w-4" />
              Cmd + K
            </button>
          </div>
        </motion.div>
      </div>

      {/* Footer meta */}
      <footer className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 border-t border-white/[0.08] pt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/35 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Morven Lobo — All systems nominal</span>
        <div className="flex items-center gap-6">
          <button onClick={() => scrollToSection('index')} className="transition-colors hover:text-alabaster">
            Back to index ↑
          </button>
          <span className="hidden items-center gap-2 sm:flex">
            <Check className="h-3 w-3 text-cyber" /> Built with React · Three.js · GSAP
          </span>
        </div>
      </footer>
    </section>
  )
}
