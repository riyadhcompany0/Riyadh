import { motion, useReducedMotion } from 'framer-motion'
import {
  BookMarked,
  BookOpen,
  Brain,
  Calculator,
  Code2,
  FlaskConical,
  Globe2,
  GraduationCap,
  Languages,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { assets } from '../config/assets'
import {
  WHATSAPP_LINK_PROPS,
  getCourseMessage,
  getWhatsAppUrl,
} from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { courseAccents } from '../data/courses'
import type { Course, CourseIcon } from '../data/courses'
import { cardItem, hoverSpring, iconPop, pressSpring } from '../lib/motion'
import { SmartImage } from './SmartImage'
import { WhatsAppIcon } from './WhatsAppIcon'

const courseIcons: Record<CourseIcon, LucideIcon> = {
  code: Code2,
  languages: Languages,
  'book-open': BookOpen,
  brain: Brain,
  calculator: Calculator,
  book: BookMarked,
  'flask-conical': FlaskConical,
  'graduation-cap': GraduationCap,
  globe: Globe2,
}

export function CourseCard({ course }: { course: Course }) {
  const { t, isRtl } = useLanguage()
  const reduce = useReducedMotion()
  const copy = t.courses.items[course.id]
  const accent = courseAccents[course.accent]
  const Icon = courseIcons[course.icon]
  const image = assets.courses[course.id]
  const message = getCourseMessage(t.whatsapp.courseTemplate, copy.name)

  return (
    <motion.article
      variants={cardItem}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={hoverSpring}
      className={`group/card relative flex h-full flex-col overflow-hidden rounded-[24px] border border-brand-purple/10 bg-white shadow-card transition-[box-shadow,border-color,background-color] duration-300 hover:shadow-lift ${accent.border}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover/card:scale-x-100 rtl:origin-right ${accent.tile}`}
      />

      <div className={`relative h-28 overflow-hidden bg-gradient-to-br ${accent.band}`}>
        {image ? (
          <>
            <SmartImage
              src={image}
              alt={copy.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.05]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-brand-purple-deep/0 transition-colors duration-300 group-hover/card:bg-brand-purple-deep/10"
            />
          </>
        ) : (
          <>
            <span className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -end-5 -top-6 h-24 w-24 rounded-full bg-white/35 transition-transform duration-500 group-hover/card:scale-110"
            />
            <span
              aria-hidden="true"
              className={`absolute -bottom-8 -start-6 h-20 w-20 rounded-full opacity-40 blur-xl transition-opacity duration-300 group-hover/card:opacity-70 ${accent.glow}`}
            />
            <motion.span
              variants={iconPop}
              className={`absolute bottom-4 start-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-soft ${accent.tile}`}
            >
              <Icon
                className="h-7 w-7 transition-transform duration-300 ease-out group-hover/card:-rotate-6 group-hover/card:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </motion.span>
          </>
        )}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover/card:opacity-80 ${accent.glow}`}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3
          id={`course-${course.id}-title`}
          className={`text-xl leading-snug ${accent.text}`}
        >
          {copy.name}
        </h3>
        <p className="mt-2 text-lg leading-relaxed text-brand-ink/75">
          {copy.description}
        </p>

        <div className="mt-5 flex-1" />

        <motion.a
          href={getWhatsAppUrl(message)}
          {...WHATSAPP_LINK_PROPS}
          aria-describedby={`course-${course.id}-title`}
          whileHover={reduce ? undefined : { y: -1 }}
          whileTap={reduce ? undefined : { scale: 0.985 }}
          transition={pressSpring}
          className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-brand-purple/15 px-4 py-2.5 text-sm font-bold text-brand-purple transition-[background-color,border-color,color] duration-300 group-hover/card:border-brand-purple group-hover/card:bg-brand-purple group-hover/card:text-brand-cream"
        >
          <span>
            {t.courses.cardCta}
            <span className="sr-only"> — {copy.name}</span>
          </span>
          <span
            className={`inline-flex transition-transform duration-300 ${
              isRtl ? 'group-hover/card:-translate-x-0.5' : 'group-hover/card:translate-x-0.5'
            }`}
          >
            <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 group-hover/card:scale-110" />
          </span>
        </motion.a>
      </div>
    </motion.article>
  )
}
