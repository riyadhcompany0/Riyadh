import { motion, useReducedMotion } from 'framer-motion'
import { getWhatsAppUrl } from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { attentionRing, softSpring } from '../lib/motion'
import { WhatsAppIcon } from './WhatsAppIcon'

export function FloatingWhatsApp() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <motion.a
      href={getWhatsAppUrl(t.whatsapp.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.a11y.whatsapp}
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.82 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...softSpring, delay: 0.7 }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.05 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      className="group fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-whatsapp text-white shadow-fab transition-[background-color,filter] hover:brightness-105 focus-visible:outline-brand-purple sm:h-16 sm:w-16"
    >
      {reduce ? null : (
        <motion.span
          aria-hidden="true"
          {...attentionRing}
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-brand-whatsapp"
        />
      )}
      <span className="relative inline-flex transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
        <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full end-0 mb-3 hidden translate-y-1 whitespace-nowrap rounded-full bg-brand-purple px-4 py-2 text-xs font-bold text-brand-cream opacity-0 shadow-lift transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
      >
        {t.hero.primaryCta}
      </span>
    </motion.a>
  )
}
