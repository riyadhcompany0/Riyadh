import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import { hoverSpring, revealContainer, revealItem, viewportOnce } from '../lib/motion'

function parseStat(value: string): { target: number; suffix: string } {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/)
  if (!match) return { target: 0, suffix: value }
  return { target: Number(match[2]), suffix: `${match[1]}${match[3]}`.replace(/^\+?/, '+') || match[3] }
}

function CountUpStat({ value }: { value: string }) {
  const reduce = useReducedMotion()
  const { target, suffix } = parseStat(value)
  const [display, setDisplay] = useState(0)
  const started = useRef(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return

    const run = () => {
      if (started.current) return
      started.current = true
      const duration = 2000
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
        setDisplay(Math.round(eased * target))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }

    if (!('IntersectionObserver' in window)) {
      run()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduce, target])

  const shown = reduce ? target : display

  return (
    <div ref={ref} className="text-4xl font-extrabold text-brand-yellow sm:text-5xl tabular-nums">
      {shown}
      {suffix}
    </div>
  )
}

export function StatsSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section aria-label={t.stats.items.map((s) => s.label).join(', ')} className="py-10 sm:py-12">
      <div className="shell">
        <motion.div
          className="grid grid-cols-1 gap-4 rounded-[2rem] bg-brand-purple px-6 py-8 text-brand-cream shadow-lift sm:grid-cols-3 sm:px-10"
          variants={revealContainer}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportOnce}
        >
          {t.stats.items.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={revealItem}
              whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
              transition={hoverSpring}
              className={`rounded-2xl px-4 py-3 text-center transition-colors duration-300 hover:bg-brand-cream/5 ${index < t.stats.items.length - 1 ? 'sm:border-e sm:border-brand-cream/15' : ''}`}
            >
              <CountUpStat value={stat.value} />
              <div className="mt-2 text-base font-semibold text-brand-cream/85">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
