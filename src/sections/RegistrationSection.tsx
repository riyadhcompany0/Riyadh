import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Send } from 'lucide-react'
import { getWhatsAppUrl } from '../config/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { getSupabaseClient } from '../lib/supabase'
import { SectionHeading } from '../components/SectionHeading'
import { revealContainer, revealItem, viewportOnce } from '../lib/motion'

function isValidPhone(phone: string, countryCode: string): boolean {
  if (!/^\d+$/.test(phone)) return false

  switch (countryCode) {
    case '966':
      return /^5\d{8}$/.test(phone)
    case '20':
      return /^1[0125]\d{8}$/.test(phone)
    case '971':
      return /^5[024568]\d{7}$/.test(phone)
    default:
      return false
  }
}

export function RegistrationSection() {
  const { t, isRtl } = useLanguage()
  const reduce = useReducedMotion()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [countryCode, setCountryCode] = useState('966')
  const [preferredDay, setPreferredDay] = useState('')
  const [levels, setLevels] = useState<string[]>([])
  const [subjects, setSubjects] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const subjectOptions = Object.values(t.courses.items).map((course) => course.name)

  const toggleValue = (value: string, list: string[], setter: (values: string[]) => void) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = t.registration.required
    if (!phone.trim()) next.phone = t.registration.required
    else if (!isValidPhone(phone, countryCode)) next.phone = t.registration.invalidPhone
    if (!preferredDay) next.preferredDay = t.registration.required
    if (levels.length === 0) next.levels = t.registration.selectAtLeastOne
    if (subjects.length === 0) next.subjects = t.registration.selectAtLeastOne
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!validate()) return

    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    const fullPhone = `+${countryCode} ${trimmedPhone}`
    const dayLabel = t.registration.days[Number(preferredDay)]
    const message = [
      t.registration.whatsappMessageTitle,
      `${t.registration.nameLabel}: ${trimmedName}`,
      `${t.registration.phoneLabel}: ${fullPhone}`,
      `${t.registration.preferredDayLabel}: ${dayLabel}`,
      `${t.registration.levelsLabel}: ${levels.join(isRtl ? '، ' : ', ')}`,
      `${t.registration.subjectsLabel}: ${subjects.join(isRtl ? '، ' : ', ')}`,
    ].join('\n')

    setSubmitting(true)
    const supabase = getSupabaseClient()
    if (!supabase) {
      console.warn('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to save leads.')
    } else {
      try {
        const { error } = await supabase.from('leads').insert({
          name: trimmedName,
          phone: fullPhone,
          levels,
          subjects,
        })
        if (error) throw error
      } catch (error) {
        console.error('Lead database save failed; continuing to WhatsApp.', error)
      }
    }
    window.location.assign(getWhatsAppUrl(message))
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
                onChange={(event) => setName(event.target.value)}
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
              <div className="flex gap-2">
                <select
                  id="lead-country"
                  name="countryCode"
                  aria-label={t.registration.phoneCountryLabel}
                  value={countryCode}
                  onChange={(event) => setCountryCode(event.target.value)}
                  className="min-h-[52px] w-[46%] min-w-0 rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-2 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15 sm:w-auto sm:px-4 sm:text-base"
                >
                  {t.registration.phoneCountries.map((country) => (
                    <option key={country.code} value={country.code}>{country.label}</option>
                  ))}
                </select>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder={t.registration.phonePlaceholder}
                  className="min-h-[52px] min-w-0 flex-1 rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-3 py-3 text-base text-brand-ink outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15 sm:px-4"
                  aria-invalid={errors.phone ? 'true' : undefined}
                  aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                />
              </div>
              {errors.phone ? <p id="lead-phone-error" className="mt-2 text-sm font-semibold text-brand-coral">{errors.phone}</p> : null}
            </div>

            <div>
              <label htmlFor="preferred-day" className="mb-2 block text-sm font-bold text-brand-purple">
                {t.registration.preferredDayLabel} <span className="text-brand-coral">*</span>
              </label>
              <select
                id="preferred-day"
                name="preferredDay"
                required
                value={preferredDay}
                onChange={(event) => setPreferredDay(event.target.value)}
                className="min-h-[52px] w-full rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-4 py-3 text-base text-brand-ink outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15"
                aria-invalid={errors.preferredDay ? 'true' : undefined}
                aria-describedby={errors.preferredDay ? 'preferred-day-error' : undefined}
              >
                <option value="">{t.registration.preferredDayPlaceholder}</option>
                {t.registration.days.map((day, index) => (
                  <option key={day} value={index}>{day}</option>
                ))}
              </select>
              {errors.preferredDay ? <p id="preferred-day-error" className="mt-2 text-sm font-semibold text-brand-coral">{errors.preferredDay}</p> : null}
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
        </motion.div>
      </div>
    </section>
  )
}
