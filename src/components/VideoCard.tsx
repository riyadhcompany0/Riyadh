import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import type { VideoCopy } from '../data/translations'
import { hoverSpring, videoItem } from '../lib/motion'

interface VideoCardProps {
  copy: VideoCopy
  poster?: string
  src: string
}

export function VideoCard({ copy, poster, src }: VideoCardProps) {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  return (
    <motion.article
      variants={videoItem}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={hoverSpring}
      className="group overflow-hidden rounded-3xl border border-brand-purple/10 bg-white shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-brand-purple/20 hover:shadow-lift"
    >
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          muted
          playsInline
          preload="metadata"
          aria-label={copy.title}
          className="block aspect-square w-full bg-black object-contain"
        />
      ) : (
        <motion.button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${t.a11y.playVideo}: ${copy.title}`}
          whileTap={reduce ? undefined : { scale: 0.995 }}
          className="group relative block aspect-square w-full overflow-hidden bg-black text-start"
        >
          {poster ? (
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain"
            />
          ) : null}
          <span className="absolute inset-0 bg-gradient-to-t from-brand-purple-deep/45 via-transparent to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-cream text-brand-purple shadow-lift transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-yellow">
              <Play className="ms-1 h-6 w-6" fill="currentColor" aria-hidden="true" />
            </span>
          </span>
        </motion.button>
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
