import { motion, useReducedMotion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SectionHeading } from '../components/SectionHeading'
import { cardGrid, cardItem, viewportCards } from '../lib/motion'

export function TestimonialsSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section">
      <div className="shell">
        <SectionHeading
          id="testimonials-heading"
          title={t.testimonials.heading}
          description={t.testimonials.description}
          className="mx-auto max-w-3xl text-center"
        />
        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={cardGrid}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportCards}
        >
          {t.testimonials.items.map((item) => (
            <motion.blockquote
              key={item.name}
              variants={cardItem}
              whileHover={reduce ? undefined : { y: -6 }}
              className="flex h-full flex-col rounded-[24px] border border-brand-purple/10 bg-white p-6 shadow-card"
            >
              <Quote className="h-8 w-8 text-brand-yellow" aria-hidden="true" />
              <p className="mt-4 flex-1 text-base leading-relaxed text-brand-ink/78">“{item.quote}”</p>
              <footer className="mt-6 border-t border-brand-purple/10 pt-4">
                <div className="font-bold text-brand-purple">{item.name}</div>
                <div className="text-sm font-semibold text-brand-ink/55">{item.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
