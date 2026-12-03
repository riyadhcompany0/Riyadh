import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { EASE_OUT, pressSpring, softSpring } from '../lib/motion'

interface VideoDialogProps {
  src: string
  title: string
  closeLabel: string
  onClose: () => void
}

export function VideoDialog({ src, title, closeLabel, onClose }: VideoDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previous?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-purple-deep/85 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-3xl"
        onClick={(event) => event.stopPropagation()}
        initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 8, scale: 0.97 }}
        transition={softSpring}
      >
        <div className="mb-3 flex justify-end">
          <motion.button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            whileHover={reduce ? undefined : { scale: 1.06, rotate: 90 }}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            transition={pressSpring}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-cream text-brand-purple transition-colors hover:bg-brand-yellow"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        </div>
        <video
          src={src}
          controls
          playsInline
          className="w-full rounded-3xl bg-black shadow-lift"
        />
      </motion.div>
    </motion.div>
  )
}
