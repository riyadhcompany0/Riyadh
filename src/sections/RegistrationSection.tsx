import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase'
import { SectionHeading } from '../components/SectionHeading'
import { revealContainer, revealItem, viewportOnce } from '../lib/motion'

function isValidEgyptianMobile(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '')
  return /^(\+?20|0)?1[0125]\d{8}$/.test(cleaned)
}

export function RegistrationSection() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [levels, setLevels] = useState<string[]>([])
  const [subjects, setSubjects] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const subjectOptions = Object.values(t.courses.items).map((c) => c.name)

  const toggleValue = (value: string, list: string[], setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = t.registration.required
    if (!phone.trim()) next.phone = t.registration.required
    else if (!isValidEgyptianMobile(phone)) next.phone = t.registration.invalidPhone
    if (levels.length === 0) next.levels = t.registration.selectAtLeastOne
    if (subjects.length === 0) next.subjects = t.registration.selectAtLeastOne
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    const message = [
      'طلب حصة تجريبية مجانية',
      `الاسم: ${trimmedName}`,
      `رقم الموبايل: ${trimmedPhone}`,
      `المرحلة الدراسية: ${levels.join('، ')}`,
      `المواد: ${subjects.join('، ')}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setSubmitting(true)
    try {
      const supabase = getSupabaseClient()
      if (!supabase) {
        console.warn('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to save leads.')
      } else {
        const { error } = await supabase.from('leads').insert({
          name: trimmedName,
          phone: trimmedPhone,
          levels,
          subjects,
        })
        if (error) throw error
      }
      setSubmitted(true)
    } catch (err) {
      console.error('Lead submission failed', err)
      // WhatsApp already opened; show success to avoid losing the lead.
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  const reset = () => {
    setName('')
    setPhone('')
    setLevels([])
    setSubjects([])
    setErrors({})
    setFormError('')
    setSubmitted(false)
  }

  return (
    <section id="register" aria-labelledby="register-heading" className="section relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,201,60,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(155,126,217,0.12),_transparent_50%)]" />
      <div className="shell relative">
        <SectionHeading
          id="register-heading"
          title={t.registration.heading}
          description={t.registration.description}
          className="mx-auto max-w-3xl text-center"
        />

        <motion.div
          className="mx-auto mt-12 max-w-3xl rounded-[2rem] border border-brand-purple/10 bg-white p-6 shadow-lift sm:p-8 lg:p-10"
          variants={revealContainer}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={viewportOnce}
        >
          {submitted ? (
            <motion.div variants={revealItem} className="py-8 text-center">
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow/25 text-brand-orange">
                <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold text-brand-purple">{t.registration.successTitle}</h3>
              <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-brand-ink/75">
                {t.registration.successMessage}
              </p>
              {!isSupabaseConfigured() ? (
                <p className="mx-auto mt-4 max-w-xl rounded-2xl bg-brand-yellow/15 px-4 py-3 text-sm font-semibold text-brand-purple/80">
                  Dev note: Supabase keys are not set, so this lead was not saved to a database.
                </p>
              ) : null}
              <button type="button" onClick={reset} className="btn-secondary mt-8">
                {t.registration.sendAnother}
              </button>
            </motion.div>
          ) : (
            <motion.form variants={revealItem} onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="lead-name" className="mb-2 block text-sm font-bold text-brand-purple">
                  {t.registration.nameLabel} <span className="text-brand-coral">*</span>
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.registration.namePlaceholder}
                  className="min-h-[52px] w-full rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-4 py-3 text-base text-brand-ink outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15"
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'lead-name-error' : undefined}
                />
                {errors.name ? <p id="lead-name-error" className="mt-2 text-sm font-semibold text-brand-coral">{errors.name}</p> : null}
              </div>

              <div>
                <label htmlFor="lead-phone" className="mb-2 block text-sm font-bold text-brand-purple">
                  {t.registration.phoneLabel} <span className="text-brand-coral">*</span>
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.registration.phonePlaceholder}
                  className="min-h-[52px] w-full rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-4 py-3 text-base text-brand-ink outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15"
                  aria-invalid={errors.phone ? 'true' : undefined}
                  aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                />
                {errors.phone ? <p id="lead-phone-error" className="mt-2 text-sm font-semibold text-brand-coral">{errors.phone}</p> : null}
              </div>

              <fieldset>
                <legend className="mb-3 block text-sm font-bold text-brand-purple">
                  {t.registration.levelsLabel} <span className="text-brand-coral">*</span>
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {t.registration.levels.map((level) => {
                    const active = levels.includes(level)
                    return (
                      <label
                        key={level}
                        className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          active
                            ? 'border-brand-purple bg-brand-purple text-brand-cream'
                            : 'border-brand-purple/15 bg-white text-brand-ink/75 hover:border-brand-lavender/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={active}
                          onChange={() => toggleValue(level, levels, setLevels)}
                        />
                        {level}
                      </label>
                    )
                  })}
                </div>
                {errors.levels ? <p className="mt-2 text-sm font-semibold text-brand-coral">{errors.levels}</p> : null}
              </fieldset>

              <fieldset>
                <legend className="mb-3 block text-sm font-bold text-brand-purple">
                  {t.registration.subjectsLabel} <span className="text-brand-coral">*</span>
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {subjectOptions.map((subject) => {
                    const active = subjects.includes(subject)
                    return (
                      <label
                        key={subject}
                        className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          active
                            ? 'border-brand-coral bg-brand-coral/10 text-brand-purple'
                            : 'border-brand-purple/15 bg-white text-brand-ink/75 hover:border-brand-coral/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={active}
                          onChange={() => toggleValue(subject, subjects, setSubjects)}
                        />
                        {subject}
                      </label>
                    )
                  })}
                </div>
                {errors.subjects ? <p className="mt-2 text-sm font-semibold text-brand-coral">{errors.subjects}</p> : null}
              </fieldset>

              {formError ? (
                <div className="rounded-2xl bg-brand-coral/10 px-4 py-3 text-sm font-semibold text-brand-coral">
                  {formError}
                </div>
              ) : null}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={reduce || submitting ? undefined : { y: -2, scale: 1.01 }}
                whileTap={reduce || submitting ? undefined : { scale: 0.985 }}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? t.registration.submitting : t.registration.submit}
              </motion.button>
            </motion.form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
