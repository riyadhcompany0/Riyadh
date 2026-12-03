import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import type { Lang } from '../data/translations'
import { layoutSpring, pressSpring } from '../lib/motion'

const options: Lang[] = ['ar', 'en']

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, t, setLang } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <div
      role="group"
      aria-label={t.a11y.languageSwitcher}
      className={`flex items-center rounded-full border border-brand-purple/15 bg-white/80 p-1 ${className}`.trim()}
    >
      {options.map((option) => {
        const active = lang === option
        return (
          <motion.button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            onClick={() => setLang(option)}
            whileHover={reduce ? undefined : { scale: active ? 1 : 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.96 }}
            transition={pressSpring}
            className={`relative min-h-11 rounded-full px-3 text-[0.78rem] font-bold transition-colors ${
              active
                ? 'text-brand-cream'
                : 'text-brand-purple/70 hover:text-brand-purple'
            }`}
          >
            {active ? (
              <motion.span
                aria-hidden="true"
                layoutId={reduce ? undefined : 'language-active'}
                className="absolute inset-0 rounded-full bg-brand-purple shadow-sm"
                transition={layoutSpring}
              />
            ) : null}
            <span className="relative z-10">{t.languages[option]}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
