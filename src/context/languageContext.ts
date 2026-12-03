import { createContext } from 'react'
import type { Lang, Translation } from '../data/translations'

export interface LanguageContextValue {
  lang: Lang
  dir: 'rtl' | 'ltr'
  isRtl: boolean
  t: Translation
  setLang: (lang: Lang) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
