import { useCallback, useMemo, useRef, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { useDismiss } from './useDismiss'

interface DatePickerProps {
  id: string
  name?: string
  value: string // YYYY-MM-DD or ''
  min: string // YYYY-MM-DD
  placeholder: string
  lang: 'ar' | 'en'
  invalid?: boolean
  describedBy?: string
  onChange: (value: string) => void
}

const pad = (n: number) => String(n).padStart(2, '0')
const toIso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`
const parse = (iso: string): [number, number, number] => {
  const [y, m, d] = iso.split('-').map(Number)
  return [y, m - 1, d]
}

export function DatePicker({ id, name, value, min, placeholder, lang, invalid, describedBy, onChange }: DatePickerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [minY, minM] = parse(min)
  const [view, setView] = useState<[number, number]>([minY, minM])
  const close = useCallback(() => setOpen(false), [])
  useDismiss(ref, open, close)

  const locale = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB'
  const isAr = lang === 'ar'
  // Week starts Saturday in Arabic, Sunday in English.
  const weekStart = isAr ? 6 : 0

  const monthName = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(view[0], view[1], 1)),
    [locale, view],
  )
  const weekdays = useMemo(() => {
    const names = isAr
      ? ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'] // Sunday first
      : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
    return Array.from({ length: 7 }, (_, i) => names[(weekStart + i) % 7])
  }, [isAr, weekStart])

  const display = value
    ? new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(parse(value)[0], parse(value)[1], parse(value)[2]))
    : ''

  const [vy, vm] = view
  const firstDow = new Date(vy, vm, 1).getDay()
  const offset = (firstDow - weekStart + 7) % 7
  const daysInMonth = new Date(vy, vm + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]

  const atMinMonth = vy === minY && vm === minM
  const shift = (delta: number) => {
    const d = new Date(vy, vm + delta, 1)
    setView([d.getFullYear(), d.getMonth()])
  }

  const toggle = () => {
    if (!open) {
      const [y, m] = value ? parse(value) : parse(min)
      setView([y, m])
    }
    setOpen(!open)
  }

  const PrevIcon = isAr ? ChevronRight : ChevronLeft
  const NextIcon = isAr ? ChevronLeft : ChevronRight
  const todayIso = min

  return (
    <div ref={ref} className="relative">
      {name ? <input type="hidden" name={name} value={value} /> : null}
      <button
        type="button"
        id={id}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid ? 'true' : undefined}
        aria-describedby={describedBy}
        onClick={toggle}
        className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-4 py-3 text-start text-base outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15 ${open ? 'border-brand-lavender ring-4 ring-brand-lavender/15' : ''}`}
      >
        <span className={value ? 'font-semibold text-brand-ink' : 'text-brand-ink/50'}>{display || placeholder}</span>
        <CalendarDays className="h-5 w-5 shrink-0 text-brand-lavender" aria-hidden="true" />
      </button>
      {open ? (
        <div
          role="dialog"
          aria-label={placeholder}
          className="absolute start-0 top-full z-30 mt-2 w-full max-w-[22rem] rounded-3xl border border-brand-purple/10 bg-white p-4 shadow-lift"
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => shift(-1)}
              disabled={atMinMonth}
              aria-label={isAr ? 'الشهر السابق' : 'Previous month'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-brand-purple transition hover:bg-brand-lavender/15 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <PrevIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="text-base font-bold text-brand-purple">{monthName}</span>
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label={isAr ? 'الشهر التالي' : 'Next month'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-brand-purple transition hover:bg-brand-lavender/15"
            >
              <NextIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-brand-lavender">
            {weekdays.map((w, i) => (
              <span key={i} className="py-1">{w}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              if (day === null) return <span key={`e${i}`} />
              const iso = toIso(vy, vm, day)
              const disabled = iso < min
              const selected = iso === value
              const isToday = iso === todayIso
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  onClick={() => {
                    onChange(iso)
                    setOpen(false)
                  }}
                  className={`flex aspect-square items-center justify-center rounded-full text-sm font-semibold transition ${
                    selected
                      ? 'bg-brand-purple text-brand-cream'
                      : disabled
                        ? 'cursor-not-allowed text-brand-ink/25'
                        : isToday
                          ? 'bg-brand-yellow/40 text-brand-purple hover:bg-brand-yellow/60'
                          : 'text-brand-ink hover:bg-brand-lavender/20'
                  }`}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
