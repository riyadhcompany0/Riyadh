import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Sparkles } from 'lucide-react'
import { assets } from '../config/assets'
import { useLanguage } from '../context/useLanguage'
import { SectionHeading } from '../components/SectionHeading'
import { SmartImage } from '../components/SmartImage'
import { cardItem, revealContainer, revealItem, viewportOnce } from '../lib/motion'

export function AboutSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const image = assets.about

  return (
    <section id="about" aria-labelledby="about-heading" className="section bg-white">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={cardItem}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportOnce}
          className="relative"
        >
          <div className="absolute -start-4 -top-4 h-24 w-24 rounded-full bg-brand-yellow/40 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-6 -end-4 h-32 w-32 rounded-full bg-brand-lavender/25 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-purple/10 bg-brand-lavender/10 shadow-soft">
            <div className="relative aspect-[4/4.5]">
              {image ? (
                <SmartImage src={image} alt={t.about.imageAlt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-brand-cream via-brand-lavender/15 to-brand-yellow/20">
                  <div className="dot-grid absolute inset-0 opacity-40" aria-hidden="true" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-[2rem] bg-white/80 p-8 text-center shadow-soft backdrop-blur-sm">
                      <Sparkles className="mx-auto h-12 w-12 text-brand-orange" aria-hidden="true" />
                      <p className="mt-4 text-lg font-bold text-brand-purple">{t.academyName}</p>
                      <p className="mt-1 text-sm font-semibold text-brand-ink/60">{t.tagline}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div>
          <SectionHeading id="about-heading" title={t.about.heading} description={t.about.description} />
          <motion.ul
            className="mt-8 space-y-4"
            variants={revealContainer}
            initial={reduce ? false : 'hidden'}
            whileInView={reduce ? undefined : 'visible'}
            viewport={viewportOnce}
          >
            {t.about.points.map((point) => (
              <motion.li key={point} variants={revealItem} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow/25 text-brand-orange">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-lg leading-relaxed text-brand-ink/80">{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
