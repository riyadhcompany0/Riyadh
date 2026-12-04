import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { FacebookIcon } from '../components/FacebookIcon'
import { InstagramIcon } from '../components/InstagramIcon'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { revealContainer, revealItem, viewportOnce } from '../lib/motion'

export function ContactSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section pt-8 sm:pt-10">
      <div className="shell">
        <motion.div
          variants={revealContainer}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2.5rem] bg-brand-purple px-6 py-14 text-center text-brand-cream shadow-lift sm:px-10 lg:px-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -start-16 -top-16 h-48 w-48 rounded-full bg-brand-yellow/20 blur-3xl" />
            <div className="absolute -bottom-20 -end-10 h-56 w-56 rounded-full bg-brand-coral/20 blur-3xl" />
          </div>
          <motion.h2 id="contact-heading" variants={revealItem} className="relative text-3xl font-extrabold leading-tight text-brand-cream sm:text-4xl lg:text-5xl">
            {t.contact.heading}
          </motion.h2>
          <motion.p variants={revealItem} className="relative mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-brand-cream/85">
            {t.contact.description}
          </motion.p>
          <motion.div variants={revealItem} className="relative mt-8 flex justify-center">
            <WhatsAppButton message={t.whatsapp.general} variant="onDark" className="w-full sm:w-auto">
              {t.contact.cta}
            </WhatsAppButton>
          </motion.div>
          <div className="relative mt-6 flex justify-center gap-3">
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.a11y.facebook}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-cream/30 text-brand-cream transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.a11y.instagram}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-cream/30 text-brand-cream transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
