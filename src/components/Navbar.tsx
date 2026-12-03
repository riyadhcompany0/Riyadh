import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { getWhatsAppUrl } from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import {
  EASE_OUT,
  layoutSpring,
  pressSpring,
  revealContainer,
  revealItem,
} from '../lib/motion'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { WhatsAppIcon } from './WhatsAppIcon'

const SECTION_IDS = ['home', 'about', 'why', 'courses', 'how', 'faq', 'register'] as const

const navLinkBase =
  'group relative inline-flex min-h-11 items-center rounded-full px-2.5 text-[0.9rem] font-bold transition-colors xl:px-4 xl:text-[0.95rem]'

export function Navbar() {
  const { t } = useLanguage()
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'why', label: t.nav.why },
    { id: 'courses', label: t.nav.courses },
    { id: 'how', label: t.nav.how },
    { id: 'faq', label: t.nav.faq },
  ]

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <motion.header
      className="sticky top-0 z-50 bg-brand-cream/85 backdrop-blur-sm"
      initial={reduce ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-brand-cream/95 shadow-[0_1px_0_rgba(73,48,107,0.1)] backdrop-blur-md"
        initial={false}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
      />

      <div className="shell relative flex h-[4.5rem] items-center justify-between gap-2 lg:h-20 lg:gap-3">
        <motion.a
          href="#home"
          aria-label={`${t.logoMark} ${t.academyName}`}
          className="shrink-0 rounded-2xl"
          onClick={() => setOpen(false)}
          whileHover={reduce ? undefined : { scale: 1.015 }}
          whileTap={reduce ? undefined : { scale: 0.985 }}
          transition={pressSpring}
        >
          <Logo size="nav" />
        </motion.a>

        <nav aria-label={t.a11y.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {links.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <motion.a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    whileHover={reduce ? undefined : { y: -1 }}
                    transition={pressSpring}
                    className={`${navLinkBase} ${
                      isActive
                        ? 'text-brand-purple'
                        : 'text-brand-ink/70 hover:bg-white/60 hover:text-brand-purple'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        aria-hidden="true"
                        layoutId={reduce ? undefined : 'desktop-nav-active'}
                        className="absolute inset-0 rounded-full bg-white shadow-sm"
                        transition={layoutSpring}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 start-1/2 h-0.5 w-4 -translate-x-1/2 scale-x-0 rounded-full bg-brand-coral/80 transition-transform duration-200 ease-out group-hover:scale-x-100"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{link.label}</span>
                  </motion.a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <motion.a
            href={getWhatsAppUrl(t.whatsapp.general)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.975 }}
            transition={pressSpring}
            className="hidden min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-coral px-4 text-sm font-bold text-brand-purple-deep transition-colors hover:bg-brand-orange lg:inline-flex xl:px-5"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{t.nav.register}</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            transition={pressSpring}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-purple/15 bg-white/70 text-brand-purple transition-colors hover:border-brand-purple/40 xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={reduce ? false : { rotate: -45, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { rotate: 45, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
              >
                {open ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 bg-brand-purple-deep/20 backdrop-blur-[2px] xl:hidden"
          />
        ) : null}

        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0.12 : 0.26, ease: EASE_OUT }}
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-brand-purple/10 bg-brand-cream px-5 pb-6 pt-4 shadow-[0_24px_48px_-24px_rgba(73,48,107,0.35)] xl:hidden"
          >
            <motion.nav
              aria-label={t.a11y.mainNav}
              variants={revealContainer}
              initial={reduce ? false : 'hidden'}
              animate="visible"
            >
              <motion.ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <motion.li key={link.id} variants={revealItem}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? 'true' : undefined}
                      className={`relative flex min-h-[3.25rem] items-center rounded-2xl px-4 text-lg font-bold transition-colors ${
                        active === link.id
                          ? 'text-brand-purple'
                          : 'text-brand-ink/75 hover:bg-white/70'
                      }`}
                    >
                      {active === link.id ? (
                        <motion.span
                          aria-hidden="true"
                          layoutId={reduce ? undefined : 'mobile-nav-active'}
                          className="absolute inset-0 rounded-2xl bg-white"
                          transition={layoutSpring}
                        />
                      ) : null}
                      <span className="relative z-10">{link.label}</span>
                    </a>
                  </motion.li>
                ))}
                <motion.li variants={revealItem} className="mt-3">
                  <motion.a
                    href="#register"
                    onClick={() => setOpen(false)}
                    whileTap={reduce ? undefined : { scale: 0.985 }}
                    transition={pressSpring}
                    className="flex min-h-[3.25rem] items-center justify-center rounded-2xl bg-brand-coral px-5 text-lg font-bold text-brand-purple-deep transition-colors hover:bg-brand-orange"
                  >
                    {t.nav.register}
                  </motion.a>
                </motion.li>
              </motion.ul>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
