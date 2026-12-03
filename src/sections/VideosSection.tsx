import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { assets } from '../config/assets'
import { useLanguage } from '../context/useLanguage'
import { videos } from '../data/videos'
import type { VideoId } from '../data/videos'
import { SectionHeading } from '../components/SectionHeading'
import { VideoCard } from '../components/VideoCard'
import { VideoDialog } from '../components/VideoDialog'
import { cardGrid, viewportCards } from '../lib/motion'

export function VideosSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [activeId, setActiveId] = useState<VideoId | null>(null)

  const closeVideo = useCallback(() => setActiveId(null), [])
  const activeSource = activeId ? assets.videoSources[activeId] : null
  const activeCopy = activeId ? t.videos.items[activeId] : null

  return (
    <section id="videos" aria-labelledby="videos-heading" className="section bg-white">
      <div className="shell">
        <SectionHeading
          id="videos-heading"
          title={t.videos.heading}
          description={t.videos.description}
          className="mx-auto max-w-3xl text-center"
        />
        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={cardGrid}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportCards}
        >
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              copy={t.videos.items[video.id]}
              thumbnail={assets.videoThumbnails[video.id]}
              hasSource={Boolean(assets.videoSources[video.id])}
              onPlay={() => setActiveId(video.id)}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeId && activeSource && activeCopy ? (
          <VideoDialog
            key={activeId}
            title={activeCopy.title}
            src={activeSource}
            closeLabel={t.a11y.closeVideo}
            onClose={closeVideo}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}
