import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { languages } from '../content'
import type { Lang } from '../content'

const sections = ['pillars', 'programs', 'map', 'grants', 'transparency', 'updates']

export function Nav() {
  const { t, lang, setLang, isRtl } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.1, 0.5] },
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const links = [
    { id: 'pillars', label: t.nav.pillars, count: '04' },
    { id: 'programs', label: t.nav.programs, count: '06' },
    { id: 'map', label: t.nav.map, count: 'SY' },
    { id: 'grants', label: t.nav.grants, count: '' },
    { id: 'transparency', label: t.nav.transparency, count: '' },
  ]

  const light = !scrolled && !open

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-terracotta focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-alabaster"
      >
        {t.nav.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-all duration-500 ease-silk ${
          light
            ? 'border-white/10 bg-transparent text-alabaster'
            : 'border-black/10 bg-alabaster/90 text-ink backdrop-blur-xl'
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <a href="#top" aria-label={t.nav.home} className="group flex items-center gap-3">
            <span
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-500 ${
                light ? 'border-white/30 group-hover:border-terracotta' : 'border-black/25 group-hover:border-terracotta'
              }`}
            >
              <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true" fill="none">
                <path d="M8 6h8.5C22 6 25 9.5 25 15s-3 9-8.5 9H8V6Z" stroke="currentColor" strokeWidth="1.4" />
                <path d="M13 11h3.2c2.4 0 3.8 1.5 3.8 4s-1.4 4-3.8 4H13v-8Z" fill="currentColor" opacity="0.9" />
              </svg>
              <span className="absolute -end-1 -top-1 h-1.5 w-1.5 bg-terracotta" aria-hidden="true" />
            </span>
            <span className="hidden min-w-0 flex-col leading-tight xs:flex">
              <span className="font-display text-[13px] font-medium tracking-tight">
                {isRtl ? 'المؤسسة الألمانية' : 'Deutsche Stiftung'}
              </span>
              <span
                className={`font-mono text-[8px] uppercase tracking-[0.16em] ${light ? 'text-alabaster/65' : 'text-ink/62'}`}
              >
                {isRtl ? 'للتعليم والتنمية' : 'Bildung & Entwicklung'}
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`group relative flex items-start gap-1 py-2 font-sans text-[12.5px] transition-colors ${
                  light ? 'text-alabaster/80 hover:text-alabaster' : 'text-ink/72 hover:text-ink'
                } ${active === link.id ? (light ? 'text-alabaster' : 'text-ink') : ''}`}
              >
                <span>{link.label}</span>
                {link.count && (
                  <span
                    className={`mt-0.5 font-mono text-[8px] tracking-wider ${
                      active === link.id ? (light ? 'text-terracottaLight' : 'text-terracottaInk') : light ? 'text-alabaster/65' : 'text-ink/58'
                    }`}
                  >
                    {link.count}
                  </span>
                )}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-terracotta transition-transform duration-500 ease-silk rtl:origin-right ${
                    active === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div
              className={`hidden items-center gap-1 font-mono text-[10px] tracking-[0.12em] sm:flex ${
                light ? 'text-alabaster/65' : 'text-ink/62'
              }`}
              role="group"
              aria-label="Language"
            >
              {languages.map((l, i) => (
                <span key={l.id} className="flex items-center gap-1">
                  {i > 0 && <span aria-hidden="true" className="opacity-30">/</span>}
                  <button
                    type="button"
                    onClick={() => setLang(l.id as Lang)}
                    aria-current={lang === l.id ? 'true' : undefined}
                    aria-label={`${l.label} · ${l.name}`}
                    className={`px-0.5 py-1 transition-colors ${
                      lang === l.id
                        ? (light ? 'text-terracottaLight' : 'text-terracottaInk')
                        : light
                          ? 'text-alabaster/65 hover:text-alabaster'
                          : 'text-ink/62 hover:text-ink'
                    }`}
                  >
                    {l.label}
                  </button>
                </span>
              ))}
            </div>

            <a
              href="#grants"
              className={`hidden h-10 items-center gap-2 px-4 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 md:inline-flex ${
                light
                  ? 'border border-white/30 text-alabaster hover:bg-alabaster hover:text-ink'
                  : 'bg-ink text-alabaster hover:bg-terracotta'
              }`}
            >
              {t.nav.cta}
              <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              className={`flex h-10 w-10 items-center justify-center border transition-colors xl:hidden ${
                light ? 'border-white/30' : 'border-black/25'
              }`}
            >
              {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-obsidian pb-8 pt-[76px] text-alabaster xl:hidden"
          >
            <div className="shell flex flex-1 flex-col">
              <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                <span className="eyebrow text-sage/72">{t.hero.regLabel}</span>
                <span className="eyebrow text-sage/72">SY · 2026</span>
              </div>

              <nav aria-label="Mobile" className="mt-4 flex flex-col">
                {links.map((link, i) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between border-b border-white/10 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] text-terracotta">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[clamp(1.6rem,7vw,2.4rem)] tracking-tightest">{link.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-sage/82 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:-scale-x-100"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  {languages.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLang(l.id as Lang)}
                      className={`border px-3 py-2 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                        lang === l.id
                          ? 'border-terracotta bg-terracotta text-alabaster'
                          : 'border-white/25 text-sage/78 hover:border-alabaster'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
                <a
                  href="#grants"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-alabaster px-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink"
                >
                  {t.nav.cta}
                  <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <div className="mt-auto pt-10">
                <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-sage/72">
                  {t.footer.contact.address.join(' · ')}
                </p>
                <p className="mt-2 font-mono text-[10px] text-sage/72">{t.footer.contact.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
