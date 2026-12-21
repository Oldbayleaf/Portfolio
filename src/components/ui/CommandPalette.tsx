import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, Github, Globe, Layers, Linkedin, Phone, Terminal } from 'lucide-react'
import { navLinks, socials } from '../../lib/data'
import { copyEmail, copyPhone, scrollToSection, type SectionId } from '../../lib/state'

const socialIcon = (label: string) =>
  label === 'GitHub' ? (
    <Github className="h-4 w-4" />
  ) : label === 'LinkedIn' ? (
    <Linkedin className="h-4 w-4" />
  ) : (
    <Globe className="h-4 w-4" />
  )

const openSocial = (label: string) => {
  const social = socials.find((entry) => entry.label === label)
  if (social) window.open(social.href, '_blank', 'noopener,noreferrer')
}

interface PaletteItem {
  id: string
  label: string
  hint: string
  icon: React.ReactNode
  run: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

/** Mini command palette (Cmd/Ctrl + K or click) for quick navigation. */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)

  const items = useMemo<PaletteItem[]>(
    () => [
      ...navLinks.map((link) => ({
        id: `go-${link.id}`,
        label: `Go to ${link.label}`,
        hint: 'Navigation',
        icon: <Layers className="h-4 w-4" />,
        run: () => scrollToSection(link.id as SectionId),
      })),
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: 'Action',
        icon: <Copy className="h-4 w-4" />,
        run: copyEmail,
      },
      {
        id: 'copy-phone',
        label: 'Copy phone number',
        hint: 'Action',
        icon: <Phone className="h-4 w-4" />,
        run: copyPhone,
      },
      ...socials.map((social) => ({
        id: `open-${social.label.toLowerCase()}`,
        label: `Open ${social.label} profile`,
        hint: 'Link',
        icon: socialIcon(social.label),
        run: () => openSocial(social.label),
      })),
      {
        id: 'terminal-contact',
        label: 'Jump to contact',
        hint: 'Navigation',
        icon: <Terminal className="h-4 w-4" />,
        run: () => scrollToSection('contact'),
      },
    ],
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
    }
  }, [open])

  const execute = (item: PaletteItem) => {
    item.run()
    onClose()
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setCursor((c) => (c + 1) % Math.max(1, filtered.length))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setCursor((c) => (c - 1 + filtered.length) % Math.max(1, filtered.length))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const item = filtered[cursor]
      if (item) execute(item)
    } else if (event.key === 'Escape') {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[18vh]"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-card relative w-full max-w-xl overflow-hidden"
            onKeyDown={onKeyDown}
          >
            <div className="relative z-[2] flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
              <Terminal className="h-4 w-4 text-indigo-soft" />
              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setCursor(0)
                }}
                placeholder="Type a command or search…"
                className="w-full bg-transparent font-mono text-sm text-alabaster placeholder:text-alabaster/30 focus:outline-none"
              />
              <kbd className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] text-alabaster/40">
                ESC
              </kbd>
            </div>

            <ul className="relative z-[2] max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center font-mono text-xs text-alabaster/40">
                  No commands found
                </li>
              )}
              {filtered.map((item, index) => (
                <li key={item.id}>
                  <button
                    onMouseEnter={() => setCursor(index)}
                    onClick={() => execute(item)}
                    className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-3 text-left transition-colors ${
                      index === cursor ? 'bg-indigo/15 text-alabaster' : 'text-alabaster/70'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={index === cursor ? 'text-indigo-soft' : 'text-alabaster/40'}>
                        {item.icon}
                      </span>
                      <span className="text-sm">{item.label}</span>
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/35">
                      {item.hint}
                      {index === cursor && <ArrowUpRight className="h-3 w-3" />}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="relative z-[2] flex items-center justify-between border-t border-white/[0.08] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/35">
              <span>↑ ↓ to navigate · ↵ to run</span>
              <span>⌘K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
