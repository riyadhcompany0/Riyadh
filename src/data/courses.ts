export type CourseId =
  | 'programming'
  | 'english'
  | 'arabic'
  | 'ucmas'
  | 'math'
  | 'quran'
  | 'science'
  | 'english_course'
  | 'studies'

export type CourseIcon =
  | 'code'
  | 'languages'
  | 'book-open'
  | 'brain'
  | 'calculator'
  | 'book'
  | 'flask-conical'
  | 'graduation-cap'
  | 'globe'

export type CourseAccent = 'purple' | 'lavender' | 'yellow' | 'orange' | 'coral'

export interface Course {
  id: CourseId
  icon: CourseIcon
  accent: CourseAccent
}

/**
 * The nine academy courses, in display order.
 * Visible names and descriptions live in src/data/translations.ts.
 * Image paths live in src/config/assets.ts.
 */
export const courses: readonly Course[] = [
  { id: 'programming', icon: 'code', accent: 'purple' },
  { id: 'english', icon: 'languages', accent: 'orange' },
  { id: 'arabic', icon: 'book-open', accent: 'coral' },
  { id: 'ucmas', icon: 'brain', accent: 'yellow' },
  { id: 'math', icon: 'calculator', accent: 'lavender' },
  { id: 'quran', icon: 'book', accent: 'purple' },
  { id: 'science', icon: 'flask-conical', accent: 'orange' },
  { id: 'english_course', icon: 'graduation-cap', accent: 'yellow' },
  { id: 'studies', icon: 'globe', accent: 'coral' },
]

interface AccentStyles {
  band: string
  tile: string
  text: string
  glow: string
  border: string
}

/** Static Tailwind classes per accent so the compiler can see them. */
export const courseAccents: Record<CourseAccent, AccentStyles> = {
  purple: {
    band: 'from-brand-purple/12 to-brand-lavender/10',
    tile: 'bg-brand-purple text-brand-cream',
    text: 'text-brand-purple',
    glow: 'bg-brand-purple/25',
    border: 'hover:border-brand-purple/25',
  },
  lavender: {
    band: 'from-brand-lavender/20 to-brand-lavender/5',
    tile: 'bg-brand-lavender text-white',
    text: 'text-brand-purple',
    glow: 'bg-brand-lavender/35',
    border: 'hover:border-brand-lavender/40',
  },
  yellow: {
    band: 'from-brand-yellow/30 to-brand-yellow/10',
    tile: 'bg-brand-yellow text-brand-purple-deep',
    text: 'text-[#8A6500]',
    glow: 'bg-brand-yellow/45',
    border: 'hover:border-brand-yellow/60',
  },
  orange: {
    band: 'from-brand-orange/20 to-brand-orange/5',
    tile: 'bg-brand-orange text-white',
    text: 'text-[#B45309]',
    glow: 'bg-brand-orange/35',
    border: 'hover:border-brand-orange/40',
  },
  coral: {
    band: 'from-brand-coral/20 to-brand-coral/5',
    tile: 'bg-brand-coral text-white',
    text: 'text-[#C24141]',
    glow: 'bg-brand-coral/35',
    border: 'hover:border-brand-coral/40',
  },
}
