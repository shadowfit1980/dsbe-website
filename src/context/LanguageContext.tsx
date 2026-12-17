import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { content, type Copy, type Lang } from '../content'

interface LanguageContextValue {
  lang: Lang
  dir: 'ltr' | 'rtl'
  isRtl: boolean
  t: Copy
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const isLang = (value: string | null): value is Lang =>
  value === 'de' || value === 'en' || value === 'ar'

const meta: Record<Lang, { title: string; description: string; locale: string }> = {
  de: {
    title: 'Deutsche Stiftung für Bildung und Entwicklung — Syrien',
    description:
      'Offiziell registrierte Stiftung für Bildung, nachhaltigen Wiederaufbau, soziale Teilhabe und Umweltschutz in ganz Syrien. Registrierungsbescheid Nr. 3185 Q.T.R.',
    locale: 'de_DE',
  },
  en: {
    title: 'German Foundation for Education and Development — Syria',
    description:
      'A nationally registered foundation for education, sustainable reconstruction, social inclusion and environmental protection across Syria. Registration Decree No. 3185 Q.T.R.',
    locale: 'en_GB',
  },
  ar: {
    title: 'المؤسسة الألمانية للتعليم والتنمية — سوريا',
    description:
      'مؤسسة مسجلة رسمياً للتعليم وإعادة الإعمار المستدام والرعاية الاجتماعية وحماية البيئة في عموم سوريا. قرار التسجيل رقم 3185 Q.T.R.',
    locale: 'ar_SY',
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'de'
    const stored = window.localStorage.getItem('dsbe-lang')
    return isLang(stored) ? stored : 'de'
  })

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    root.classList.toggle('is-rtl', lang === 'ar')
    window.localStorage.setItem('dsbe-lang', lang)

    const m = meta[lang]
    document.title = m.title
    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', m.description)
    setMeta('meta[property="og:title"]', 'content', m.title)
    setMeta('meta[property="og:description"]', 'content', m.description)
    setMeta('meta[property="og:locale"]', 'content', m.locale)
    setMeta('meta[property="og:url"]', 'content', `${window.location.origin}${import.meta.env.BASE_URL}`)
    const canonical = document.querySelector('link[rel="canonical"]')
    canonical?.setAttribute('href', `${window.location.origin}${import.meta.env.BASE_URL}`)
    let schema = document.getElementById('dsbe-schema') as HTMLScriptElement | null
    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'dsbe-schema'
      schema.type = 'application/ld+json'
      document.head.appendChild(schema)
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: m.title,
      description: m.description,
      url: `${window.location.origin}${import.meta.env.BASE_URL}`,
      email: 'grants@dsbe-syria.org',
      areaServed: 'Syria',
      knowsLanguage: ['de', 'ar', 'en'],
    })
  }, [lang, dir])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    document.documentElement.classList.add('lang-switching')
    window.setTimeout(() => document.documentElement.classList.remove('lang-switching'), 420)
  }, [])

  const value = useMemo(
    () => ({ lang, dir, isRtl: lang === 'ar', t: content[lang], setLang }),
    [lang, dir, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
