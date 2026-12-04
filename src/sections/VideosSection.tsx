import { motion, useReducedMotion } from 'framer-motion'
import { assets } from '../config/assets'
import { useLanguage } from '../context/useLanguage'
import { videos } from '../data/videos'
import { SectionHeading } from '../components/SectionHeading'
import { VideoCard } from '../components/VideoCard'
import { cardGrid, viewportCards } from '../lib/motion'

export function VideosSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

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
              poster={assets.videoThumbnails[video.id]}
              src={assets.videoSources[video.id]}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
