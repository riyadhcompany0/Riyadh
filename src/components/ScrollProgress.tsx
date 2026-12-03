import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'

export function ScrollProgress() {
  const reduce = useReducedMotion()
  const { isRtl } = useLanguage()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (reduce) return null

  return (
    <motion.div
      aria-hidden="true"
      data-scroll-progress="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px] bg-gradient-to-r from-brand-coral via-brand-yellow to-brand-lavender"
      style={{
        scaleX,
        transformOrigin: isRtl ? 'right' : 'left',
      }}
    />
  )
}
