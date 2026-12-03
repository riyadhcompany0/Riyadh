import type { Transition, Variants } from 'framer-motion'

/**
 * Shared motion language for the academy site.
 *
 * One timing scale, one easing family, and one spring family keep every section
 * feeling like part of the same product. Only transform and opacity are animated
 * so the page stays compositor-friendly; shadows, borders, and colors live in CSS.
 */

/** Premium "out" curve: fast start, long soft landing. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]
/** Symmetric curve for continuous decorative motion. */
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1]

export const DURATION = {
  micro: 0.18,
  control: 0.24,
  card: 0.55,
  reveal: 0.68,
  hero: 0.82,
} as const

export const pressSpring: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 28,
}

export const hoverSpring: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 26,
  mass: 0.7,
}

export const softSpring: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
}

export const layoutSpring: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 34,
  mass: 0.7,
}

/** Slow, mirroring loop used by decorative hero/about elements. */
export const floatLoop = (duration = 6.5, delay = 0): Transition => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: 'mirror',
  ease: 'easeInOut',
})

export const viewportOnce = {
  once: true,
  amount: 0.16,
} as const

export const viewportCards = {
  once: true,
  amount: 0.06,
} as const

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
}

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

export const heroVisual: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.965 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.hero, ease: EASE_OUT, delay: 0.08 },
  },
}

/** Hero badge: a small, friendly pop without bouncing. */
export const heroBadge: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
}

/** Staggered word reveal for the main headline. */
export const heroWordContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.03,
    },
  },
}

export const heroWord: Variants = {
  hidden: { opacity: 0, y: '0.5em' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

export const heroHighlight: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

/** Inner 1:1 card and Zoom badge in the hero illustration. */
export const heroInnerCard: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.62, ease: EASE_OUT, delay: 0.3 },
  },
}

export const heroZoomBadge: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: EASE_OUT, delay: 0.58 },
  },
}

/** Floating science chips around the hero illustration. */
export const heroChip: Variants = {
  hidden: { opacity: 0, scale: 0.82, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 220, damping: 20, delay: 0.62 },
  },
}

/* -------------------------------------------------------------------------- */
/* Scroll reveals                                                             */
/* -------------------------------------------------------------------------- */

export const revealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.02,
    },
  },
}

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.56, ease: EASE_OUT },
  },
}

/** Denser stagger for the eight-card course grid. */
export const cardGrid: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.05,
    },
  },
}

export const cardItem: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

export const videoItem: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.56, ease: EASE_OUT },
  },
}

/** Small feature row used in the About section. */
export const featureItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
}

export const fadeItem: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.38, ease: EASE_OUT },
  },
}

/** Animated accent rules under section headings and method steps. */
export const lineGrow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_OUT, delay: 0.15 },
  },
}

export const headingAccent: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
}

/** Small icon pop used inside feature rows and course cards. */
export const iconPop: Variants = {
  hidden: { opacity: 0, scale: 0.72 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 18, delay: 0.08 },
  },
}

/** One-time attention ring for the floating WhatsApp action. */
export const attentionRing = {
  initial: { opacity: 0.35, scale: 1 },
  animate: { opacity: 0, scale: 1.65 },
  transition: { duration: 1.15, delay: 1.5, ease: 'easeOut' },
} as const

/* -------------------------------------------------------------------------- */
/* Closing contact surface                                                    */
/* -------------------------------------------------------------------------- */

/** Final booking surface: surface first, then content, then actions. */
export const contactSurface: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.66,
      ease: EASE_OUT,
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
}

export const contactItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: EASE_OUT },
  },
}
