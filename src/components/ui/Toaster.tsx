import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Info } from 'lucide-react'
import { toastBus, type Toast } from '../../lib/state'

/** Toast stack fed by the module-level toast bus (copy email, etc.). */
export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const timers: number[] = []
    const unsubscribe = toastBus.subscribe((toast) => {
      setToasts((prev) => [...prev.slice(-2), toast])
      timers.push(
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== toast.id))
        }, 2800),
      )
    })
    return () => {
      unsubscribe()
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[95] flex flex-col items-end gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card flex items-center gap-3 px-4 py-3"
          >
            {toast.tone === 'success' ? (
              <Check className="h-4 w-4 text-cyber" strokeWidth={2.2} />
            ) : (
              <Info className="h-4 w-4 text-indigo-soft" strokeWidth={2.2} />
            )}
            <span className="font-mono text-xs tracking-wide text-alabaster/85">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
