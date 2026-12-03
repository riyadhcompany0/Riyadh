import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import type { VideoCopy } from '../data/translations'
import { hoverSpring, pressSpring, videoItem } from '../lib/motion'

interface VideoCardProps {
  copy: VideoCopy
  thumbnail: string | null
  hasSource: boolean
  onPlay: () => void
}

export function VideoCard({ copy, thumbnail, hasSource, onPlay }: VideoCardProps) {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  const media = (
    <>
      {thumbnail ? (
        <img
          src={thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="dot-grid-light absolute inset-0 opacity-70"
          />
          <span
            aria-hidden="true"
            className="absolute -start-8 -top-10 h-32 w-32 rounded-full bg-brand-lavender/45 transition-transform duration-500 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-12 end-6 h-28 w-28 rounded-full bg-brand-coral/40 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-6 start-8 h-3 w-3 rounded-full bg-brand-yellow"
          />
        </>
      )}

      <span className="absolute inset-0 bg-gradient-to-t from-brand-purple-deep/55 via-transparent to-transparent" />
      <span className="absolute inset-0 bg-brand-purple-deep/0 transition-colors duration-300 group-hover:bg-brand-purple-deep/15" />

      {hasSource ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 -translate-x-[320%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[520%]"
        />
      ) : null}

      <span className="absolute inset-0 flex items-center justify-center">
        <span
          className={`relative flex h-16 w-16 items-center justify-center rounded-full shadow-lift transition duration-300 ${
            hasSource
              ? 'bg-brand-cream text-brand-purple group-hover:scale-110 group-hover:bg-brand-yellow'
              : 'bg-brand-cream/90 text-brand-purple/60'
          }`}
        >
          {hasSource ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-100 rounded-full border border-brand-cream/70 opacity-0 transition duration-300 group-hover:scale-125 group-hover:opacity-100"
            />
          ) : null}
          <Play className="ms-1 h-6 w-6" fill="currentColor" aria-hidden="true" />
        </span>
      </span>

      {!hasSource ? (
        <span className="absolute bottom-4 start-4 rounded-full bg-brand-cream px-3 py-1 text-xs font-bold text-brand-purple">
          {t.videos.comingSoon}
        </span>
      ) : null}
    </>
  )

  return (
    <motion.article
      variants={videoItem}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={hoverSpring}
      className="group overflow-hidden rounded-3xl border border-brand-purple/10 bg-white shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-brand-purple/20 hover:shadow-lift"
    >
      {hasSource ? (
        <motion.button
          type="button"
          onClick={onPlay}
          aria-label={`${t.a11y.playVideo}: ${copy.title}`}
          whileTap={reduce ? undefined : { scale: 0.995 }}
          transition={pressSpring}
          className="relative block aspect-video w-full overflow-hidden bg-brand-purple text-start"
        >
          {media}
        </motion.button>
      ) : (
        <div
          className="relative aspect-video w-full overflow-hidden bg-brand-purple"
          role="img"
          aria-label={`${t.videos.comingSoon}: ${copy.title}`}
        >
          {media}
        </div>
      )}

      <div className="p-5 sm:p-6">
        <h3 className="text-xl leading-snug transition-colors duration-200 group-hover:text-brand-lavender">
          {copy.title}
        </h3>
        <p className="mt-2 text-lg leading-relaxed text-brand-ink/75">
          {copy.description}
        </p>
      </div>
    </motion.article>
  )
}
