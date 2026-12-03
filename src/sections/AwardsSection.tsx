import { motion, useReducedMotion } from 'framer-motion'
import { Award, BadgeCheck, Trophy } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SectionHeading } from '../components/SectionHeading'
import { cardGrid, cardItem, viewportCards } from '../lib/motion'

const icons = [Trophy, BadgeCheck, Award] as const

export function AwardsSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="awards" aria-labelledby="awards-heading" className="section bg-white">
      <div className="shell">
        <SectionHeading
          id="awards-heading"
          title={t.awards.heading}
          description={t.awards.description}
          className="mx-auto max-w-3xl text-center"
        />
        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={cardGrid}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportCards}
        >
          {t.awards.items.map((item, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.article
                key={item.title}
                variants={cardItem}
                className="rounded-[24px] border border-dashed border-brand-purple/20 bg-brand-cream/60 p-7 text-center"
              >
                <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-yellow/20 text-brand-orange">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-purple">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-brand-ink/70">{item.description}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
