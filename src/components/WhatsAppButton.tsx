import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { WHATSAPP_LINK_PROPS, getWhatsAppUrl } from '../config/siteConfig'
import { pressSpring } from '../lib/motion'
import { WhatsAppIcon } from './WhatsAppIcon'

type Variant = 'primary' | 'secondary' | 'onDark' | 'card' | 'nav'

interface WhatsAppButtonProps {
  message: string
  children: ReactNode
  variant?: Variant
  className?: string
  srSuffix?: string
  iconClassName?: string
}

const variantClasses: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  onDark: 'btn-on-dark',
  nav: 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-coral px-5 text-sm font-bold text-brand-purple-deep transition hover:bg-brand-orange',
  card: 'inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-brand-purple/15 px-4 py-2.5 text-sm font-bold text-brand-purple transition group-hover/card:border-brand-purple group-hover/card:bg-brand-purple group-hover/card:text-brand-cream',
}

export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  className = '',
  srSuffix,
  iconClassName,
}: WhatsAppButtonProps) {
  const reduce = useReducedMotion()

  return (
    <motion.a
      href={getWhatsAppUrl(message)}
      {...WHATSAPP_LINK_PROPS}
      whileHover={reduce ? undefined : { y: -2.5, scale: 1.03 }}
      whileTap={reduce ? undefined : { scale: 0.975 }}
      transition={pressSpring}
      className={`group/btn relative overflow-hidden ${variantClasses[variant]} ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
      />
      <span className="relative z-10 inline-flex shrink-0 transition-transform duration-200 group-hover/btn:-rotate-6 group-hover/btn:scale-110">
        <WhatsAppIcon
          className={iconClassName ?? (variant === 'card' ? 'h-5 w-5' : 'h-5 w-5 shrink-0')}
        />
      </span>
      <span className="relative z-10">
        {children}
        {srSuffix ? <span className="sr-only"> {srSuffix}</span> : null}
      </span>
    </motion.a>
  )
}
