import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { revealContainer, revealItem, viewportOnce } from '../lib/motion'
import { FacebookIcon } from './FacebookIcon'
import { InstagramIcon } from './InstagramIcon'
import { Logo } from './Logo'
import { WhatsAppButton } from './WhatsAppButton'

const currentYear = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'courses', label: t.nav.courses },
    { id: 'how', label: t.nav.how },
    { id: 'faq', label: t.nav.faq },
    { id: 'register', label: t.nav.register },
  ]

  return (
    <footer className="bg-brand-purple-deep text-brand-cream">
      <motion.div
        className="shell grid gap-10 py-14 md:grid-cols-12 md:gap-8 lg:py-16"
        variants={revealContainer}
        initial={reduce ? false : 'hidden'}
        whileInView={reduce ? undefined : 'visible'}
        viewport={viewportOnce}
      >
        <motion.div variants={revealItem} className="md:col-span-5">
          <Logo variant="dark" size="footer" />
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-brand-cream/75">
            {t.footer.description}
          </p>
        </motion.div>

        <motion.nav aria-label={t.a11y.footerNav} variants={revealItem} className="md:col-span-3">
          <h2 className="text-sm font-extrabold text-brand-yellow">{t.footer.quickLinks}</h2>
          <ul className="mt-4 space-y-1">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="group relative inline-flex min-h-11 items-center text-lg text-brand-cream/80 transition-colors hover:text-brand-cream"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 start-0 h-px w-full origin-left scale-x-0 bg-brand-yellow/70 transition-transform duration-200 ease-out group-hover:scale-x-100 rtl:origin-right"
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>

        <motion.div variants={revealItem} className="md:col-span-4">
          <h2 className="text-sm font-extrabold text-brand-yellow">{t.footer.follow}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <motion.a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.a11y.facebook}
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-brand-cream/20 px-4 text-base font-semibold text-brand-cream/85 transition-colors hover:border-brand-cream/50 hover:text-brand-cream"
            >
              <FacebookIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              {t.footer.facebook}
            </motion.a>
            <motion.a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.a11y.instagram}
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-brand-cream/20 px-4 text-base font-semibold text-brand-cream/85 transition-colors hover:border-brand-cream/50 hover:text-brand-cream"
            >
              <InstagramIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              {t.footer.instagram}
            </motion.a>
          </div>

          <div className="mt-6">
            <WhatsAppButton variant="onDark" message={t.whatsapp.general} className="min-h-12 px-5 text-sm">
              {t.contact.cta}
            </WhatsAppButton>
          </div>
        </motion.div>
      </motion.div>

      <div className="border-t border-brand-cream/10">
        <div className="shell flex flex-col gap-2 py-6 pb-24 text-sm text-brand-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright.replace('{year}', String(currentYear))}</p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
