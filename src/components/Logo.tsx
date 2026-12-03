import { useState } from 'react'
import { assets } from '../config/assets'
import { useLanguage } from '../context/useLanguage'

interface LogoProps {
  variant?: 'light' | 'dark'
  compact?: boolean
  size?: 'nav' | 'hero' | 'footer'
}

export function Logo({ variant = 'light', compact = false, size }: LogoProps) {
  const { t } = useLanguage()
  const [imageFailed, setImageFailed] = useState(false)
  const isDark = variant === 'dark'
  const imageSource = isDark ? assets.logoOnDark ?? assets.logo : assets.logo

  const sizeClass =
    size === 'nav'
      ? 'h-10 w-auto max-w-[180px] object-contain sm:h-12'
      : size === 'hero'
        ? 'h-[96px] w-auto max-w-[280px] object-contain sm:h-[120px] lg:h-[140px]'
        : size === 'footer'
          ? 'h-16 w-auto max-w-[220px] object-contain sm:h-20'
          : 'h-12 w-auto max-w-[200px] object-contain sm:h-14'

  if (imageSource && !imageFailed) {
    return (
      <img
        src={imageSource}
        alt={t.a11y.logoAlt}
        className={sizeClass}
        onError={() => setImageFailed(true)}
      />
    )
  }

  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl text-[0.78rem] font-extrabold tracking-wide ${
          isDark
            ? 'border border-brand-cream/25 bg-brand-cream/10 text-brand-cream'
            : 'bg-brand-purple text-brand-cream'
        }`}
      >
        {t.logoMark}
        <span className="absolute inset-x-0 top-0 flex h-1">
          <span className="flex-1 bg-brand-purple" />
          <span className="flex-1 bg-brand-lavender" />
          <span className="flex-1 bg-brand-yellow" />
          <span className="flex-1 bg-brand-orange" />
          <span className="flex-1 bg-brand-coral" />
        </span>
      </span>

      <span
        className={
          compact
            ? 'hidden flex-col leading-tight sm:flex'
            : 'flex flex-col leading-tight'
        }
      >
        <span
          className={`text-base font-extrabold leading-snug ${
            isDark ? 'text-brand-cream' : 'text-brand-purple'
          }`}
        >
          {t.academyName}
        </span>
        {compact ? null : (
          <span
            className={`text-xs font-semibold ${
              isDark ? 'text-brand-yellow' : 'text-brand-coral'
            }`}
          >
            {t.tagline}
          </span>
        )}
      </span>
    </span>
  )
}
