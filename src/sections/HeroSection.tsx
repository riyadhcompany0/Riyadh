import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { useFinePointer } from '../hooks/useFinePointer'
import { heroContainer, heroItem, pressSpring, floatLoop } from '../lib/motion'
import { WhatsAppButton } from '../components/WhatsAppButton'

export function HeroSection() {
  const { t, isRtl } = useLanguage()
  const reduce = useReducedMotion()
  const finePointer = useFinePointer()
  const animateDecor = !reduce && finePointer
  const Arrow = isRtl ? ArrowLeft : ArrowRight

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top,_rgba(255,201,60,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_end,_rgba(155,126,217,0.16),_transparent_50%)]" />
        <motion.div
          className="absolute -start-20 -top-16 h-72 w-72 rounded-full bg-brand-yellow/25 blur-3xl"
          animate={animateDecor ? { y: [0, -18, 0], x: [0, 10, 0] } : undefined}
          transition={animateDecor ? floatLoop(14, 0) : undefined}
        />
        <motion.div
          className="absolute end-[-6rem] top-24 h-80 w-80 rounded-full bg-brand-lavender/20 blur-3xl"
          animate={animateDecor ? { y: [0, 16, 0], x: [0, -12, 0] } : undefined}
          transition={animateDecor ? floatLoop(16, 1.2) : undefined}
        />
        <motion.div
          className="absolute bottom-0 start-1/3 h-64 w-64 rounded-full bg-brand-coral/15 blur-3xl"
          animate={animateDecor ? { y: [0, -12, 0], scale: [1, 1.06, 1] } : undefined}
          transition={animateDecor ? floatLoop(18, 0.6) : undefined}
        />
        <motion.span
          className="absolute start-[10%] top-24 hidden h-5 w-5 rounded-full bg-brand-yellow sm:block"
          animate={animateDecor ? { y: [0, -10, 0] } : undefined}
          transition={animateDecor ? floatLoop(6, 0.2) : undefined}
        />
        <motion.span
          className="absolute end-[15%] top-32 hidden h-8 w-8 rounded-full bg-brand-coral/60 sm:block"
          animate={animateDecor ? { y: [0, 12, 0] } : undefined}
          transition={animateDecor ? floatLoop(7.5, 0.8) : undefined}
        />
        <motion.span
          className="absolute bottom-24 start-[18%] hidden h-4 w-4 rounded-full bg-brand-lavender sm:block"
          animate={animateDecor ? { y: [0, -8, 0] } : undefined}
          transition={animateDecor ? floatLoop(5.5, 1.1) : undefined}
        />
      </div>

      <div className="shell">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          variants={heroContainer}
          initial={reduce ? false : 'hidden'}
          animate="visible"
        >
          <motion.span
            variants={heroItem}
            className="inline-flex items-center gap-2 rounded-full border border-brand-purple/10 bg-white/80 px-4 py-2 text-sm font-bold text-brand-purple shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            {t.hero.badge}
          </motion.span>

          <motion.h1
            id="hero-heading"
            variants={heroItem}
            className="mt-7 text-balance text-[2.5rem] font-extrabold leading-[1.2] text-brand-purple sm:text-6xl lg:text-[4.5rem] lg:leading-[1.15]"
          >
            {t.hero.heading}{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-brand-purple">{t.hero.headingHighlight}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.1em] bottom-[0.12em] -z-0 h-[0.42em] rounded-full bg-brand-yellow/70"
              />
            </span>
            {t.hero.headingAfter}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mx-auto mt-6 max-w-2xl text-lg leading-[1.9] text-brand-ink/75 sm:text-xl"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <WhatsAppButton message={t.whatsapp.general} className="w-full sm:w-auto">
              {t.hero.primaryCta}
            </WhatsAppButton>
            <motion.a
              href="#courses"
              className="btn-secondary group w-full sm:w-auto"
              whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.975 }}
              transition={pressSpring}
            >
              <span>{t.hero.secondaryCta}</span>
              <Arrow
                className={`h-4 w-4 transition-transform duration-200 ${isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`}
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>

          <motion.div
            variants={heroItem}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {[
              { value: '1:1', label: isRtl ? 'طفل واحد مع مدرس واحد' : 'One student, one teacher' },
              { value: 'Zoom', label: isRtl ? 'حصص مباشرة وتفاعلية' : 'Live interactive sessions' },
              { value: isRtl ? 'مجانية' : 'Free', label: isRtl ? 'أول حصة تجريبية' : 'First trial session' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-brand-purple/8 bg-white/75 px-5 py-4 shadow-sm backdrop-blur-sm"
              >
                <div className="text-2xl font-extrabold text-brand-purple">{item.value}</div>
                <div className="mt-1 text-sm font-semibold text-brand-ink/65">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
