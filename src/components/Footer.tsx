import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, ArrowUp, Facebook, Instagram, Linkedin, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { languages } from '../content'
import type { Lang } from '../content'
import { channelNote, feedbackLabel, pendingChannels, site, studioLabel } from '../lib/site'

export function Footer() {
  const { t, lang, setLang, isRtl } = useLanguage()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState(false)

  const socials = [
    { label: 'Facebook', href: site.contact.facebook, Icon: Facebook },
    { label: 'LinkedIn', href: site.contact.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: site.contact.instagram, Icon: Instagram },
  ]

  function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(true)
      return
    }
    setError(false)
    setSubscribed(true)
  }

  return (
    <footer className="relative overflow-hidden bg-forestDeep text-alabaster">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(18,53,39,0.9),transparent_55%)]" />
      <div className="shell relative">
        <div className="grid grid-cols-1 gap-10 border-t border-white/15 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-5">
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="relative flex h-12 w-12 items-center justify-center border border-white/30 transition-colors group-hover:border-terracotta">
                <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path d="M8 6h8.5C22 6 25 9.5 25 15s-3 9-8.5 9H8V6Z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M13 11h3.2c2.4 0 3.8 1.5 3.8 4s-1.4 4-3.8 4H13v-8Z" fill="currentColor" opacity="0.9" />
                </svg>
                <span className="absolute -end-1 -top-1 h-1.5 w-1.5 bg-terracotta" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[15px] font-medium tracking-tight">{t.hero.eyebrow}</span>
                <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-sage/62">
                  3185 Q.T.R. · Rif Dimashq
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-[44ch] text-[13px] leading-relaxed text-sage/78">{t.footer.about}</p>

            <div className="mt-8">
              <p className="eyebrow text-sage/78">{t.footer.contact.title}</p>
              <div className="mt-3 flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" strokeWidth={1.4} aria-hidden="true" />
                <address className="not-italic">
                  {t.footer.contact.address.map((line) => (
                    <span key={line} className="block text-[12px] leading-relaxed text-sage/82">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <a
                href={`mailto:${t.footer.contact.email}`}
                className="mt-3 inline-flex items-center gap-2 text-[12px] text-sage/82 transition-colors hover:text-terracotta"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                {t.footer.contact.email}
              </a>
               {site.contact.phone ? <a href={`tel:${site.contact.phone}`} className="mt-2 inline-block font-mono text-[9px] uppercase tracking-[0.12em] text-sage/78 hover:text-terracottaLight">{site.contact.phone}</a> : <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-sage/60">{channelNote[lang]}</p>}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {t.footer.columns.map((col) => (
                <nav key={col.title} aria-label={col.title}>
                  <p className="eyebrow text-sage/78">{col.title}</p>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="link-underline inline-block text-[12.5px] text-sage/82 transition-colors hover:text-alabaster"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-[36ch]">
                  <p className="font-display text-[15px] font-medium tracking-tight">{t.footer.newsletter.title}</p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-sage/82">{t.footer.newsletter.body}</p>
                </div>

                <div className="w-full sm:max-w-[300px]">
                  {!subscribed ? (
                    <>
                      <form onSubmit={subscribe} className="flex items-center gap-2 border-b border-white/25 pb-2">
                        <label htmlFor="newsletter" className="sr-only">
                          {t.footer.newsletter.placeholder}
                        </label>
                        <input
                          id="newsletter"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setError(false)
                          }}
                          placeholder={t.footer.newsletter.placeholder}
                          autoComplete="email"
                          required
                          aria-invalid={error}
                          className="min-w-0 flex-1 bg-transparent py-1.5 text-[12px] text-alabaster placeholder:text-sage/82 focus:outline-none"
                        />
                        <button
                          type="submit"
                          aria-label={t.footer.newsletter.cta}
                          className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/25 text-sage/78 transition-colors hover:border-terracotta hover:bg-terracotta hover:text-alabaster"
                        >
                          <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </form>
                      <p aria-live="polite" className={`mt-2 font-mono text-[8px] leading-relaxed tracking-[0.06em] ${error ? 'text-terracottaLight' : 'text-sage/82'}`}>
                        {error ? t.grants.form.emailInvalid : t.footer.newsletter.privacy}
                      </p>
                    </>
                  ) : (
                    <p aria-live="polite" className="border-b border-terracotta/40 pb-3 font-mono text-[10px] leading-relaxed text-sage/78">
                      {t.footer.newsletter.success}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {socials.map(({ label, href, Icon }) => href ? (
                    <a key={label} href={href} target="_blank" rel="noreferrer noopener" aria-label={label} className="flex h-9 w-9 items-center justify-center border border-white/20 text-sage/72 transition-colors hover:border-terracotta hover:text-terracotta">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                    </a>
                  ) : (
                    <span key={label} role="img" title={pendingChannels[lang]} aria-label={`${label} · ${pendingChannels[lang]}`} className="social-pending flex h-9 w-9 items-center justify-center border border-white/10 text-sage/35">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                    </span>
                  ))}
                  <span className="ms-2 font-mono text-[8px] uppercase tracking-[0.14em] text-sage/82">
                    {t.footer.socialTitle}
                  </span>
                </div>

                <div className="flex items-center gap-2" role="group" aria-label={t.footer.langLabel}>
                  {languages.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLang(l.id as Lang)}
                      aria-current={lang === l.id ? 'true' : undefined}
                      className={`px-1.5 py-1 font-mono text-[9px] tracking-[0.12em] transition-colors ${
                        lang === l.id ? 'text-terracottaLight' : 'text-sage/72 hover:text-alabaster'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <a href="#feedback" className="link-underline inline-flex items-center gap-2 text-[11px] text-sage/82">{feedbackLabel[lang]}<ArrowRight className="h-3 w-3 rtl:-scale-x-100" /></a>
                <a href="#studio" className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/55 hover:text-terracottaLight">{studioLabel[lang]}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-[88ch]">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/78">
                {t.footer.legal.title} · {t.footer.legal.reg}
              </p>
              <p className="mt-2 text-[10px] leading-relaxed text-sage/78">{t.footer.legal.body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-sage/82">{t.footer.rights}</span>
              <a
                href="#top"
                aria-label={t.footer.backTop}
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-sage/72 transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="shell -mb-[0.18em] translate-y-[0.12em] whitespace-nowrap font-display text-[18vw] font-medium leading-none tracking-tightest text-white/[0.035]">
          {isRtl ? '3185' : 'DSBE · 3185'}
        </p>
      </div>
    </footer>
  )
}
