import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './context/LanguageProvider'
import { useLanguage } from './context/useLanguage'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { ScrollProgress } from './components/ScrollProgress'
import { HeroSection } from './sections/HeroSection'
import { RegistrationSection } from './sections/RegistrationSection'
import { AboutSection } from './sections/AboutSection'
import { WhySection } from './sections/WhySection'
import { StatsSection } from './sections/StatsSection'
import { CoursesSection } from './sections/CoursesSection'
import { LearningMethodSection } from './sections/LearningMethodSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { VideosSection } from './sections/VideosSection'
import { FaqSection } from './sections/FaqSection'
import { ContactSection } from './sections/ContactSection'

function Website() {
  const { t } = useLanguage()

  return (
    <div className="relative overflow-x-clip">
      <a
        href="#main"
        className="fixed start-4 top-4 z-[70] -translate-y-24 rounded-full bg-brand-purple px-5 py-3 text-sm font-bold text-brand-cream shadow-lift transition focus:translate-y-0"
      >
        {t.a11y.skipToContent}
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <RegistrationSection />
        <AboutSection />
        <WhySection />
        <StatsSection />
        <CoursesSection />
        <LearningMethodSection />
        <TestimonialsSection />
        <VideosSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <Website />
      </LanguageProvider>
    </MotionConfig>
  )
}
