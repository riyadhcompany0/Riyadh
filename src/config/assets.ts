import type { CourseId } from '../data/courses'
import type { VideoId } from '../data/videos'

/**
 * Central asset mapping.
 *
 * Every image/video path used by the website is defined here. To publish a real
 * asset, copy the file into the matching folder under `public/assets/` and set
 * the value below (keep it `null` to show the designed placeholder).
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
    tour: null,
    session: null,
    private: null,
  } satisfies Record<VideoId, string | null>,
  videoSources: {
    tour: null,
    session: null,
    private: null,
  } satisfies Record<VideoId, string | null>,
  ogImage: '/assets/hero/og-cover.svg',
}
