import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import { useFinePointer } from '../hooks/useFinePointer'
import { courses } from '../data/courses'
import { SectionHeading } from '../components/SectionHeading'
import { CourseCard } from '../components/CourseCard'
import { cardGrid, floatLoop, viewportCards } from '../lib/motion'

export function CoursesSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const finePointer = useFinePointer()

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="section relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-28 top-20 -z-10 h-64 w-64 rounded-full bg-brand-coral/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 top-1/2 -z-10 h-56 w-56 rounded-full bg-brand-lavender/10 blur-3xl"
        animate={!reduce && finePointer ? { y: [0, -14, 0], scale: [1, 1.06, 1] } : undefined}
        transition={!reduce && finePointer ? floatLoop(16, 0.8) : undefined}
      />
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="courses-heading"
            title={t.courses.heading}
            description={t.courses.description}
          />
          <motion.span
            aria-hidden="true"
            className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-[9px] border-brand-yellow/50 md:flex"
            animate={!reduce && finePointer ? { rotate: [0, 18, 0], y: [0, -5, 0] } : undefined}
            transition={!reduce && finePointer ? floatLoop(10, 0.5) : undefined}
          />
        </div>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={cardGrid}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportCards}
        >
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
