import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { siteConfig } from '../config/siteConfig'
import { assets } from '../config/assets'
import { translations } from '../data/translations'
import type { Lang } from '../data/translations'
import { LanguageContext } from './languageContext'
import type { LanguageContextValue } from './languageContext'

const STORAGE_KEY = 'lsa-language'

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ar'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'en' || stored === 'ar' ? stored : 'ar'
}

function setMeta(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector)
  if (element) element.content = content
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
  }, [])

  const value = useMemo<LanguageContextValue>(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    return {
      lang,
      dir,
      isRtl: lang === 'ar',
      t: translations[lang],
      setLang,
    }
  }, [lang, setLang])

  useEffect(() => {
    const { t } = value
    document.documentElement.lang = lang
    document.documentElement.dir = value.dir
    window.localStorage.setItem(STORAGE_KEY, lang)

    document.title = t.meta.title
    setMeta('meta[name="description"]', t.meta.description)
    setMeta('meta[property="og:title"]', t.meta.title)
    setMeta('meta[property="og:description"]', t.meta.description)
    setMeta('meta[property="og:site_name"]', t.academyName)
    setMeta('meta[property="og:locale"]', lang === 'ar' ? 'ar_EG' : 'en_US')
    setMeta('meta[name="twitter:title"]', t.meta.title)
    setMeta('meta[name="twitter:description"]', t.meta.description)

    const ogImage = siteConfig.siteUrl
      ? new URL(assets.ogImage, siteConfig.siteUrl).href
      : assets.ogImage
    setMeta('meta[property="og:image"]', ogImage)
    if (siteConfig.siteUrl) setMeta('meta[property="og:url"]', `${siteConfig.siteUrl}/`)
    setMeta('meta[name="twitter:image"]', ogImage)

    const canonical = document.querySelector<HTMLLinkElement>('#canonical-link')
    if (canonical) {
      if (siteConfig.siteUrl) {
        canonical.href = `${siteConfig.siteUrl}/`
      } else {
        canonical.removeAttribute('href')
      }
    }
  }, [lang, value])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
