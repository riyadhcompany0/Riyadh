import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'
import { EASE_OUT } from '../lib/motion'

type SmartImageProps = HTMLMotionProps<'img'>

/**
 * Image that fades in once the file is decoded. Falls back to an instant
 * appearance when reduced motion is requested, and keeps all native img props.
 */
export function SmartImage({ className = '', onLoad, ...props }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)
  const reduce = useReducedMotion()

  return (
    <motion.img
      {...props}
      onLoad={(event) => {
        setLoaded(true)
        onLoad?.(event)
      }}
      initial={false}
      animate={{ opacity: loaded ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 0.55, ease: EASE_OUT }}
      className={className}
    />
  )
}
