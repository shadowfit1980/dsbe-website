import { BadgeCheck, Download, FileText, Landmark, Scale } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { GridLines, Reveal, SectionHead } from './ui'

export function Transparency() {
  const { t, isRtl } = useLanguage()

  return (
    <section
      id="transparency"
      className="relative overflow-hidden bg-alabaster py-20 sm:py-24 lg:py-28"
      aria-labelledby="transparency-title"
    >
      <GridLines tone="light" count={6} />
      <div className="shell relative">
        <SectionHead
          label={t.transparency.label}
          index="07 / 09"
          title={<span id="transparency-title">{t.transparency.title}</span>}
          intro={t.transparency.intro}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* register */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 border-t border-black/20 pt-4">
              <div>
                <h3 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium tracking-tight text-ink">
                  {t.transparency.tableTitle}
                </h3>
                <p className="mt-1 text-[12px] text-ink/62">{t.transparency.tableSub}</p>
              </div>
              <span className="hidden font-mono text-[8px] uppercase tracking-[0.14em] text-ink/72 sm:block">REG. 3185</span>
            </div>

            <dl className="mt-6 border-t border-black/15">
              {t.transparency.rows.map((row, i) => (
                <div
                  key={row.k}
                  className="group grid grid-cols-1 gap-1 border-b border-black/15 py-3.5 transition-colors hover:bg-white/40 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="flex items-start gap-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.13em] text-ink/58 sm:col-span-4 sm:pt-0.5">
                    <span className="hidden text-terracottaInk sm:inline">{String(i + 1).padStart(2, '0')}</span>
                    {row.k}
                  </dt>
                  <dd className="text-[12.5px] leading-relaxed text-ink/80 sm:col-span-8">{row.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* decree */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="grain relative flex h-full flex-col overflow-hidden bg-forest p-6 text-alabaster sm:p-8">
              <div className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full border border-white/[0.08]" />

              <div className="relative flex items-center justify-between gap-3 border-t border-white/20 pt-3">
                <span className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-sage/72">
                  <BadgeCheck className="h-3.5 w-3.5 text-terracotta" strokeWidth={1.4} aria-hidden="true" />
                  {t.transparency.verified}
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/82">2026 · SY</span>
              </div>

              <div className="relative mt-8">
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-sage/62">REGISTRATION DECREE</p>
                <p className="mt-2 font-display text-[clamp(3.4rem,7vw,5.2rem)] font-medium leading-[0.85] tracking-tightest text-alabaster">
                  3185
                </p>
                <p className="mt-1 font-mono text-[13px] tracking-[0.3em] text-terracottaLight">Q.T.R.</p>
              </div>

              <div className="relative mt-8 border-t border-white/15">
                {[
                  { k: t.transparency.rows[3].k, v: t.transparency.rows[3].v },
                  { k: t.transparency.rows[4].k, v: t.transparency.rows[4].v },
                  { k: t.transparency.rows[6].k, v: t.transparency.rows[6].v },
                ].map((r) => (
                  <div key={r.k} className="border-b border-white/10 py-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/72">{r.k}</p>
                    <p className="mt-1 text-[12px] leading-snug text-alabaster/85">{r.v}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/72">{t.transparency.rows[5].k}</p>
                  <p className="mt-1 max-w-[24ch] text-[11.5px] leading-snug text-alabaster/80">{t.transparency.rows[5].v}</p>
                </div>
                <div
                  className="flex h-20 w-20 shrink-0 -rotate-6 flex-col items-center justify-center border-2 border-double border-terracotta/60 text-center"
                  aria-hidden="true"
                >
                  <span className="font-mono text-[6.5px] uppercase leading-tight tracking-[0.12em] text-terracottaLight">
                    officially
                    <br />
                    registered
                  </span>
                  <BadgeCheck className="mt-1 h-4 w-4 text-terracotta/70" strokeWidth={1.2} />
                  <span className="mt-0.5 font-mono text-[6px] tracking-[0.1em] text-terracottaLight">MSAL · SYR</span>
                </div>
              </div>

              <a
                href={`${import.meta.env.BASE_URL}downloads/dsbe-registration-summary.pdf`}
                download
                className="relative mt-8 inline-flex items-center gap-2 border-t border-white/15 pt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-sage/82 transition-colors hover:text-terracotta"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                {t.transparency.rows[2].v} · PDF
              </a>
            </div>
          </Reveal>
        </div>

        {/* SDGs */}
        <Reveal className="mt-14 lg:mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-black/20 pt-4">
            <div>
              <h3 className="font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-medium tracking-tight text-ink">
                {t.transparency.sdgTitle}
              </h3>
              <p className="mt-1 max-w-[50ch] text-[12.5px] text-ink/62">{t.transparency.sdgSub}</p>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/72">SDG · 2030</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {t.transparency.sdgs.map((sdg) => (
              <div
                key={sdg.code}
                className="group flex flex-col justify-between border border-black/15 bg-white/25 p-4 transition-colors duration-500 hover:border-forest hover:bg-forest"
              >
                <span className="font-display text-2xl leading-none tracking-tight text-ink transition-colors group-hover:text-alabaster">
                  {sdg.code}
                </span>
                <span className="mt-6 text-[10.5px] leading-snug text-ink/72 transition-colors group-hover:text-sage/85">
                  {sdg.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* legal + oversight */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col border border-black/15 bg-sage/45 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center border border-forest/20 text-forest">
                  <Scale className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" />
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/72">ART. 1</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-medium tracking-tight text-ink">{t.transparency.legalTitle}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink/68">{t.transparency.legalBody}</p>
            </div>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="flex h-full flex-col border border-black/15 bg-sage/45 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center border border-forest/20 text-forest">
                  <Landmark className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" />
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/72">ART. 2</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-medium tracking-tight text-ink">{t.transparency.oversightTitle}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink/68">{t.transparency.oversightBody}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-black/15 pt-6">
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/68">
            <FileText className="h-3.5 w-3.5 text-terracotta" strokeWidth={1.4} aria-hidden="true" />
            {isRtl ? 'وثائق مؤسسية متاحة للتحميل' : 'Institutional documents available for download'}
          </p>
          <a
            href={`${import.meta.env.BASE_URL}downloads/dsbe-foundation-profile.pdf`}
            download
            className="group inline-flex min-h-[44px] items-center gap-2 border border-black/20 px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-alabaster"
          >
            {t.transparency.docsCta}
            <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" strokeWidth={1.4} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
