import { motion, useReducedMotion } from 'framer-motion'
import { Clock3, HeartHandshake, Sparkles, UserRound } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SectionHeading } from '../components/SectionHeading'
import { cardGrid, cardItem, iconPop, viewportCards } from '../lib/motion'

const icons = [UserRound, Sparkles, HeartHandshake, Clock3] as const
const accents = [
  'bg-brand-yellow/20 text-brand-orange',
  'bg-brand-lavender/20 text-brand-purple',
  'bg-brand-coral/15 text-brand-coral',
  'bg-brand-orange/15 text-brand-orange',
] as const

export function WhySection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="why" aria-labelledby="why-heading" className="section relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_center,_rgba(155,126,217,0.08),_transparent_65%)]" />
      <div className="shell relative">
        <SectionHeading
          id="why-heading"
          title={t.why.heading}
          description={t.why.description}
          className="mx-auto max-w-3xl text-center"
        />
        <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-brand-yellow" aria-hidden="true" />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
          variants={cardGrid}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportCards}
        >
          {t.why.cards.map((card, index) => {
            const Icon = icons[index] ?? Sparkles
            return (
              <motion.article
                key={card.title}
                variants={cardItem}
                whileHover={reduce ? undefined : { y: -8 }}
                className="group rounded-[24px] border border-brand-purple/10 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lift"
              >
                <motion.span
                  variants={iconPop}
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${accents[index % accents.length]}`}
                >
                  <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true" />
                </motion.span>
                <h3 className="mt-5 text-xl font-bold leading-snug text-brand-purple">{card.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-brand-ink/72">{card.description}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
