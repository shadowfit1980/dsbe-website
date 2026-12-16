import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { GridLines, Marquee, Reveal, SectionHead } from './ui'
import { images } from '../content/images'

export function Advantages() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-alabaster py-20 sm:py-24 lg:py-28" aria-labelledby="advantages-title">
      <GridLines tone="light" count={6} />
      <div className="shell relative">
        <SectionHead
          label={t.advantages.label}
          index="01 / 09"
          title={<span id="advantages-title">{t.advantages.title}</span>}
          intro={t.advantages.intro}
        />

        <div className="mt-14 grid grid-cols-1 border-t border-black/15 sm:grid-cols-2 lg:mt-20">
          {t.advantages.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.07}
              className={`group relative border-b border-black/15 py-8 sm:py-10 ${
                i % 2 === 0 ? 'sm:pe-8 lg:pe-12' : 'sm:border-s sm:border-black/15 sm:ps-8 lg:ps-12'
              } ${i < 2 ? 'lg:border-b' : ''}`}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="font-mono text-[10px] tracking-[0.18em] text-terracottaInk">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="h-1.5 w-1.5 rounded-full border border-black/20 transition-colors duration-500 group-hover:border-terracotta group-hover:bg-terracotta" aria-hidden="true" />
              </div>
              <h3 className="mt-6 max-w-[22ch] font-display text-[clamp(1.35rem,2.1vw,1.85rem)] font-medium leading-tight tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-ink/68">{item.body}</p>
              <span
                className="absolute bottom-0 start-0 h-px w-0 bg-terracotta transition-all duration-700 ease-silk group-hover:w-full"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MandateBand() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section
      id="mandate"
      className="grain relative overflow-hidden bg-forest py-20 text-alabaster sm:py-24 lg:py-32"
      aria-labelledby="mandate-title"
    >
      <GridLines tone="dark" count={6} />
      <div className="pointer-events-none absolute inset-y-0 end-0 w-full lg:w-1/2" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}images/${images.heroSecondary}`} alt="" loading="lazy" className="h-full w-full object-cover opacity-[0.16]" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/50 to-forest/20 rtl:bg-gradient-to-l" />
      </div>
      <div className="pointer-events-none absolute -end-32 -top-32 h-[520px] w-[520px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -end-16 -top-16 h-[360px] w-[360px] rounded-full border border-white/[0.06]" />

      <div className="shell relative">
        <div className="flex items-center justify-between gap-6 border-t border-white/20 pt-4">
          <span className="eyebrow inline-flex items-center gap-2.5 text-sage/82">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            {t.mandate.label}
          </span>
          <span dir="ltr" className="eyebrow text-white/65">02 / 09</span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -start-2 -top-10 select-none font-display text-[100px] leading-none text-white/[0.07] sm:-top-16 sm:text-[150px]"
              >
                „
              </span>
              <blockquote
                id="mandate-title"
                className="relative font-display text-[clamp(1.75rem,3.6vw,3.3rem)] font-medium leading-[1.12] tracking-tight text-alabaster"
              >
                {t.mandate.quote}
              </blockquote>
            </div>

            <p className="mt-8 max-w-[62ch] text-[14.5px] leading-relaxed text-sage/78">{t.mandate.body}</p>

            <div className="mt-10 flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
              </span>
              <div>
                <p className="font-display text-sm font-medium text-alabaster">{t.mandate.signatureName}</p>
                <p className="mt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-sage/82">
                  {t.mandate.signatureRole}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4">
            <div className="relative flex h-full min-h-[260px] items-center justify-center border border-white/15 p-8">
              <div className="absolute inset-3 border border-white/[0.06]" aria-hidden="true" />
              <motion.svg
                viewBox="0 0 240 240"
                className="h-52 w-52 text-sage/78"
                fill="none"
                aria-hidden="true"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 7" opacity="0.6" />
              </motion.svg>
              <svg viewBox="0 0 240 240" className="absolute h-52 w-52 text-sage/85" fill="none" aria-hidden="true">
                <circle cx="120" cy="120" r="72" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
                <circle cx="120" cy="120" r="48" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
                <circle cx="120" cy="120" r="3" fill="#D96636" />
                {[0, 90, 180, 270].map((deg) => (
                  <g key={deg} transform={`rotate(${deg} 120 120)`}>
                    <line x1="120" y1="24" x2="120" y2="48" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
                  </g>
                ))}
                <text x="120" y="96" textAnchor="middle" className="fill-current font-mono text-[8px] tracking-[0.2em]" opacity="0.7">
                  REG. NR.
                </text>
                <text x="120" y="130" textAnchor="middle" className="fill-current font-mono text-[19px] tracking-[0.04em]">
                  3185
                </text>
                <text x="120" y="146" textAnchor="middle" className="fill-current font-mono text-[8px] tracking-[0.28em]" opacity="0.7">
                  Q.T.R.
                </text>
              </svg>
              <span className="absolute bottom-4 start-4 font-mono text-[8px] uppercase tracking-[0.18em] text-sage/72">
                Rif Dimashq · SY
              </span>
              <a
                href="#transparency"
                aria-label={t.nav.transparency}
                className="absolute bottom-3 end-3 flex h-8 w-8 items-center justify-center border border-white/20 text-sage/72 transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.4} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-6 sm:grid-cols-4 lg:mt-16">
          {t.mandate.facts.map((fact, i) => (
            <Reveal key={fact.k} delay={i * 0.05}>
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-sage/72">{fact.k}</p>
              <p className="mt-2 text-[12.5px] leading-snug text-alabaster/90">{fact.v}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LegalTicker() {
  const { t } = useLanguage()
  return <Marquee items={t.hero.ticker} tone="light" />
}
