import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SectionHeading } from '../components/SectionHeading'
import { EASE_OUT, revealContainer, revealItem, viewportOnce } from '../lib/motion'

export function FaqSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section bg-white">
      <div className="shell">
        <SectionHeading
          id="faq-heading"
          title={t.faq.heading}
          description={t.faq.description}
          className="mx-auto max-w-3xl text-center"
        />
        <motion.div
          className="mx-auto mt-12 max-w-3xl space-y-4"
          variants={revealContainer}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportOnce}
        >
          {t.faq.items.map((item, index) => {
            const open = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <motion.div key={item.question} variants={revealItem} className="overflow-hidden rounded-[24px] border border-brand-purple/10 bg-brand-cream/40">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex min-h-[4.25rem] w-full items-center justify-between gap-4 px-5 py-4 text-start text-lg font-bold text-brand-purple sm:px-6"
                  >
                    <span>{item.question}</span>
                    <motion.span
                      animate={{ rotate: open ? 180 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.2, ease: EASE_OUT }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-purple shadow-sm"
                    >
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0.01 : 0.25, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-base leading-relaxed text-brand-ink/75 sm:px-6">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
