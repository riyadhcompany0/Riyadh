import type { CourseId } from '../data/courses'
import type { VideoId } from '../data/videos'
import tourVideo from '../videos/about the academy.mp4'
import sessionVideo from '../videos/how the session works.mp4'
import privateVideo from '../videos/why one teacher for one child.mp4'

/**
 * Central asset mapping.
 *
 * Public image/poster paths and imported video sources used by the website.
 */
export const assets = {
  logo: '/assets/logo/academy-logo.png' as string | null,
  logoOnDark: '/assets/logo/academy-logo.png' as string | null,
  hero: null as string | null,
  about: null as string | null,
  courses: {
    programming: null,
    english: null,
    arabic: null,
    ucmas: null,
    math: null,
    quran: null,
    science: null,
    english_course: null,
    studies: null,
  } satisfies Record<CourseId, string | null>,
  videoThumbnails: {
    tour: '/assets/videos/tour.jpg',
    session: '/assets/videos/session.jpg',
    private: '/assets/videos/private.jpg',
  } satisfies Record<VideoId, string>,
  videoSources: {
    tour: tourVideo,
    session: sessionVideo,
    private: privateVideo,
  } satisfies Record<VideoId, string>,
  ogImage: '/assets/hero/og-cover.svg',
}
