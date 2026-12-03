import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import { SectionHeading } from '../components/SectionHeading'
import { cardGrid, cardItem, viewportOnce } from '../lib/motion'

export function LearningMethodSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="how" aria-labelledby="how-heading" className="section bg-white">
      <div className="shell">
        <SectionHeading
          id="how-heading"
          title={t.method.heading}
          description={t.method.description}
          className="mx-auto max-w-3xl text-center"
        />
        <motion.ol
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={cardGrid}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportOnce}
        >
          {t.method.steps.map((step, index) => (
            <motion.li
              key={step.title}
              variants={cardItem}
              className="relative rounded-[24px] border border-brand-purple/10 bg-brand-cream/45 p-6 shadow-card"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow text-lg font-extrabold text-brand-purple-deep">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-purple">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-brand-ink/75">{step.description}</p>
              {index < t.method.steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-12 hidden h-px w-10 bg-brand-purple/15 md:-end-8 md:block"
                />
              ) : null}
            </motion.li>
          ))}
        </motion.ol>

        <div className="mt-10 text-center">
          <motion.a
            href="#register"
            whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className="btn-primary"
          >
            {t.method.cta}
          </motion.a>
        </div>
      </div>
    </section>
  )
}
