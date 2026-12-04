import { useCallback, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { useDismiss } from './useDismiss'

interface Option {
  value: string
  label: string
  short?: string
}

interface CustomSelectProps {
  id: string
  name?: string
  ariaLabel: string
  value: string
  options: Option[]
  onChange: (value: string) => void
  className?: string
  buttonClassName?: string
}

export function CustomSelect({ id, name, ariaLabel, value, options, onChange, className = '', buttonClassName = '' }: CustomSelectProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const close = useCallback(() => setOpen(false), [])
  useDismiss(ref, open, close)

  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value))
  const selected = options[selectedIndex]

  const openList = () => {
    setActive(selectedIndex)
    setOpen(true)
  }

  const choose = (index: number) => {
    onChange(options[index].value)
    setOpen(false)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) return openList()
      setActive((index) => (event.key === 'ArrowDown' ? Math.min(options.length - 1, index + 1) : Math.max(0, index - 1)))
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault()
      choose(active)
    }
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      {name ? <input type="hidden" name={name} value={value} /> : null}
      <button
        type="button"
        id={id}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onKeyDown}
        className={`flex min-h-[52px] w-full items-center justify-between gap-2 rounded-2xl border border-brand-purple/15 bg-brand-cream/40 px-3 py-3 text-start text-sm font-semibold text-brand-ink outline-none transition focus:border-brand-lavender focus:ring-4 focus:ring-brand-lavender/15 sm:px-4 sm:text-base ${open ? 'border-brand-lavender ring-4 ring-brand-lavender/15' : ''} ${buttonClassName}`}
      >
        <span className="truncate" dir="ltr">{selected?.short ?? selected?.label}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-brand-lavender transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open ? (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute start-0 top-full z-30 mt-2 max-h-64 min-w-full overflow-auto rounded-2xl border border-brand-purple/10 bg-white p-1.5 shadow-lift"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActive(index)}
                onClick={() => choose(index)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isSelected ? 'bg-brand-purple text-brand-cream' : index === active ? 'bg-brand-lavender/15 text-brand-purple' : 'text-brand-ink'
                }`}
              >
                <span>{option.label}</span>
                {isSelected ? <Check className="h-4 w-4 text-brand-yellow" aria-hidden="true" /> : null}
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
