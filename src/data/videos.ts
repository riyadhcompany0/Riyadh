export type VideoId = 'tour' | 'session' | 'private'

export interface VideoItem {
  id: VideoId
}

/**
 * Placeholder video entries, in display order.
 * Titles and descriptions live in src/data/translations.ts.
 * Thumbnail and video file paths live in src/config/assets.ts.
 */
export const videos: readonly VideoItem[] = [
  { id: 'tour' },
  { id: 'session' },
  { id: 'private' },
]
