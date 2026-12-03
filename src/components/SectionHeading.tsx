import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import {
  contactItem,
  headingAccent,
  revealContainer,
  revealItem,
  viewportOnce,
} from '../lib/motion'

interface SectionHeadingProps {
  id?: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
  align?: 'start' | 'center'
  className?: string
  /** Let a parent motion container control the entrance instead. */
  inherit?: boolean
}

export function SectionHeading({
  id,
  title,
  description,
  tone = 'light',
  align = 'start',
  className = '',
  inherit = false,
}: SectionHeadingProps) {
  const reduce = useReducedMotion()
  const { isRtl } = useLanguage()
  const isDark = tone === 'dark'
  const alignment = align === 'center' ? 'mx-auto text-center' : ''
  const itemVariant = inherit ? contactItem : revealItem

  return (
    <motion.div
      className={`max-w-2xl ${alignment} ${className}`.trim()}
      variants={inherit ? undefined : revealContainer}
      initial={inherit ? undefined : reduce ? false : 'hidden'}
      whileInView={inherit ? undefined : reduce ? undefined : 'visible'}
      viewport={inherit ? undefined : viewportOnce}
    >
      <motion.span
        aria-hidden="true"
        variants={headingAccent}
        style={{ transformOrigin: isRtl ? 'right' : 'left' }}
        className={`mb-4 block h-1 w-12 rounded-full ${
          isDark
            ? 'bg-gradient-to-r from-brand-yellow via-brand-orange to-brand-coral'
            : 'bg-gradient-to-r from-brand-purple via-brand-lavender to-brand-coral'
        } ${align === 'center' ? 'mx-auto' : ''}`}
      />
      <motion.h2
        id={id}
        variants={itemVariant}
        className={`text-[1.85rem] leading-[1.3] sm:text-4xl lg:text-[2.7rem] lg:leading-[1.25] ${
          isDark ? 'text-brand-cream' : 'text-brand-purple'
        }`}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={itemVariant}
          className={`mt-4 text-lg leading-relaxed ${
            isDark ? 'text-brand-cream/80' : 'text-brand-ink/75'
          }`}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  )
}
