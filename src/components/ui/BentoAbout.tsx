import { motion } from 'framer-motion'
import { domains, stats } from '../../lib/data'
import { setAccent } from '../../lib/state'

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

/** Viewport 2 — bento grid of engineering domains; the 3D artifact slides left. */
export function BentoAbout() {
  return (
    <section id="architecture" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        <motion.header
          custom={0}
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <span className="eyebrow">02 / Technical Architecture</span>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tighter2 text-alabaster sm:text-6xl">
              Built across the <span className="text-gradient">full stack</span> —
              from silicon-level logic to shipped product.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-alabaster/55">
            Three interlocking domains: product engineering, applied intelligence, and the
            tooling and leadership around them — each one practiced on real deliverables, not
            tutorials.
          </p>
        </motion.header>

        <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-12">
          {domains.map((domain, i) => (
            <motion.article
              key={domain.id}
              custom={i + 1}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              onPointerEnter={() => setAccent(domain.accent)}
              onPointerLeave={() => setAccent('#6366f1')}
              className={`glass-card group flex flex-col justify-between p-7 transition-transform duration-500 ease-outExpo hover:-translate-y-1 ${domain.span}`}
            >
              <div className="relative z-[2]">
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow">{domain.eyebrow}</span>
                  <span
                    className="h-2 w-2 rounded-full transition-transform duration-500 group-hover:scale-150"
                    style={{ backgroundColor: domain.accent, boxShadow: `0 0 12px ${domain.accent}` }}
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-alabaster">
                  {domain.title}
                </h3>
              </div>

              <div className="relative z-[2] mt-8 flex flex-wrap gap-2">
                {domain.items.map((item) => (
                  <span
                    key={item}
                    className="pill transition-colors duration-300 group-hover:border-white/20 group-hover:text-alabaster"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}

          {/* Stats rail */}
          <motion.div
            custom={4}
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="glass-card col-span-1 grid grid-cols-2 gap-6 p-7 md:col-span-12 md:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="relative z-[2]">
                <div className="font-display text-3xl font-bold tracking-tight text-alabaster sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/45">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
