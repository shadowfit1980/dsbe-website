import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useSite } from '../context/SiteContext'
import type { ProgramItem, ProgramStatus } from '../content/types'
import { Drawer, Reveal, SectionHead, Cta } from './ui'
import { visualCopy } from '../content/visual'
import { imageSources } from '../content/images'
import { evidenceLabel, targetLabel } from '../lib/site'

const accents = ['#D96636', '#A9805B', '#5F7F6F', '#123527']

const statusStyles: Record<string, string> = {
  active: 'bg-forest text-alabaster',
  pilot: 'bg-terracotta text-alabaster',
  planning: 'border border-ink/25 bg-alabaster/80 text-ink',
}

export function Programs() {
  const { t, isRtl, lang } = useLanguage()
  const { requestInquiry } = useSite()
  const reduce = useReducedMotion()
  const [pillar, setPillar] = useState<number | 'all'>('all')
  const [status, setStatus] = useState<string>('all')
  const [program, setProgram] = useState<ProgramItem | null>(null)
  const [open, setOpen] = useState(false)

  const filtered = useMemo(
    () =>
      t.programs.items.filter(
        (p) => (pillar === 'all' || p.pillar === pillar) && (status === 'all' || p.status === status),
      ),
    [t.programs.items, pillar, status],
  )

  const isFiltered = pillar !== 'all' || status !== 'all'

  function reset() {
    setPillar('all')
    setStatus('all')
  }

  function openProgram(p: ProgramItem) {
    setProgram(p)
    setOpen(true)
  }

  function discuss() {
    if (!program) return
    setOpen(false)
    requestInquiry({ pillar: program.pillar, program: program.title })
  }

  const activeAccent = pillar === 'all' ? '#123527' : accents[pillar - 1]

  return (
    <section
      id="programs"
      className="grain relative overflow-hidden bg-bone py-20 sm:py-24 lg:py-28"
      aria-labelledby="programs-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.35),transparent_30%)]" />
      <div className="shell relative">
        <SectionHead
          label={t.programs.label}
          index="04 / 09"
          title={<span id="programs-title">{t.programs.title}</span>}
          intro={t.programs.intro}
        />

        {/* filters */}
        <Reveal className="mt-10 lg:mt-14">
          <div className="border-y border-black/15 py-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink/58">{t.programs.filterPillar}</span>
                <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label={t.programs.filterPillar}>
                  <FilterChip active={pillar === 'all'} onClick={() => setPillar('all')}>
                    {t.programs.all}
                  </FilterChip>
                  {t.pillars.items.map((p, i) => (
                    <FilterChip
                      key={p.number}
                      active={pillar === i + 1}
                      accent={accents[i]}
                      onClick={() => setPillar(i + 1)}
                    >
                      <span className="font-mono text-[9px] opacity-60">{p.number}</span>
                      {p.name}
                    </FilterChip>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink/58">{t.programs.filterStatus}</span>
                <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label={t.programs.filterStatus}>
                  <FilterChip active={status === 'all'} onClick={() => setStatus('all')}>
                    {t.programs.all}
                  </FilterChip>
                  {(['active', 'pilot', 'planning'] as const).map((s) => (
                    <FilterChip key={s} active={status === s} onClick={() => setStatus(s)}>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          s === 'active' ? 'bg-forest' : s === 'pilot' ? 'bg-terracotta' : 'bg-ink/40'
                        }`}
                        aria-hidden="true"
                      />
                      {t.programs.statuses[s]}
                    </FilterChip>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/68" aria-live="polite">
                <span className="text-ink">{String(filtered.length).padStart(2, '0')}</span> {t.programs.resultLabel}
                {isFiltered && (
                  <span className="ms-3 inline-flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full" style={{ backgroundColor: activeAccent }} />
                    {pillar === 'all' ? t.programs.all : t.pillars.items[pillar - 1].name}
                    {status !== 'all' && ` · ${t.programs.statuses[status as ProgramStatus]}`}
                  </span>
                )}
              </p>
              {isFiltered && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-terracottaInk hover:text-ink"
                >
                  <X className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                  {t.programs.reset}
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <a href={`${import.meta.env.BASE_URL}image-credits.html`} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-[11px] leading-relaxed text-ink/75">
          {visualCopy[lang].shortNote} · {visualCopy[lang].credits}
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
        </a>

        {/* grid */}
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.id}
                layout={!reduce}
                initial={reduce ? undefined : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduce ? undefined : { y: -6 }}
                className="program-card group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => openProgram(p)}
                  className="flex h-full flex-col text-start"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest/10">
                    <img
                      src={`${import.meta.env.BASE_URL}images/${p.image}`}
                      srcSet={imageSources(p.image)}
                      sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
                      alt={p.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                    <span className="program-view absolute bottom-4 end-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-obsidian/70 text-alabaster" aria-hidden="true"><ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></span>
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
                      <span
                        className={`px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] ${statusStyles[p.status]}`}
                      >
                        {t.programs.statuses[p.status]}
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.14em] text-alabaster/80">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span
                      className="absolute bottom-0 start-0 h-[2px] w-0 transition-all duration-700 ease-silk group-hover:w-full"
                      style={{ backgroundColor: accents[p.pillar - 1] }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-5">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/58">
                      {t.pillars.items[p.pillar - 1].name}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] font-medium leading-[1.15] tracking-tight text-ink decoration-1 underline-offset-4 group-hover:underline">
                      {p.title}
                    </h3>
                    <p className="mb-5 mt-3 line-clamp-3 text-[13px] leading-relaxed text-ink/68">{p.summary}</p>

                    <div className="mt-auto flex items-end justify-between gap-4 border-t border-black/15 pt-4">
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/72">{t.programs.regionLabel}</p>
                        <p className="mt-1 text-[11.5px] text-ink/80">{p.region}</p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-black/20 text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-alabaster">
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.4} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center border border-dashed border-black/20 px-6 py-16 text-center">
            <p className="font-display text-xl tracking-tight text-ink">{t.programs.empty}</p>
            <p className="mt-2 max-w-sm text-sm text-ink/72">{t.programs.emptyHint}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-terracotta"
            >
              {t.programs.reset}
              <ArrowRight className="h-3 w-3 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        )}

        <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-black/15 pt-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/58">
            {isRtl ? 'محفظة البرامج · 2026–2028' : 'Program portfolio · 2026–2028'}
          </p>
          <Cta href="#grants" variant="ghost">
            {t.hero.ctaSecondary}
          </Cta>
        </Reveal>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} titleId="program-drawer-title" closeLabel={t.programs.drawer.close}>
        {program && (
          <>
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-forest">
                <img src={`${import.meta.env.BASE_URL}images/${program.image}`} alt={program.alt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-obsidian/20" />
              <button
                type="button"
                data-drawer-close
                onClick={() => setOpen(false)}
                aria-label={t.programs.drawer.close}
                className="absolute end-3 top-3 flex h-10 w-10 items-center justify-center border border-white/30 bg-obsidian/40 text-alabaster backdrop-blur-md transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] ${statusStyles[program.status]}`}>
                    {t.programs.statuses[program.status]}
                  </span>
                  <span className="border border-white/25 bg-obsidian/35 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-alabaster/85 backdrop-blur-sm">
                    {t.pillars.items[program.pillar - 1].name}
                  </span>
                </div>
                <span className="font-mono text-[9px] tracking-[0.14em] text-alabaster/78">
                  {t.programs.regionLabel} · {program.region}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-8 p-6 sm:p-9">
              <div>
                <p className="eyebrow text-terracottaInk">{t.programs.label}</p>
                <h3 id="program-drawer-title" className="display-md mt-3 text-ink">
                  {program.title}
                </h3>
                <p className="mt-4 max-w-[64ch] text-[14px] leading-relaxed text-ink/72">{program.summary}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-s-2 border-terracotta ps-3 text-[10px] leading-relaxed text-ink/62">
                  <span className="font-mono uppercase tracking-[0.1em] text-terracottaInk">{evidenceLabel[lang]}</span>
                  <span>·</span>
                  <span>{targetLabel[lang]}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-y border-black/15 py-4">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/72">{t.programs.drawer.funding}</p>
                  <p className="mt-1.5 font-mono text-[13px] text-ink">{program.budget}</p>
                </div>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/72">{t.programs.drawer.timeline}</p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-ink/80">{program.timeline}</p>
                </div>
              </div>

              <div>
                <h4 className="eyebrow text-ink/58">{t.programs.drawer.objective}</h4>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/80">{program.objective}</p>
              </div>

              <div>
                <h4 className="eyebrow text-ink/58">{t.programs.drawer.activities}</h4>
                <ol className="mt-3 border-t border-black/15">
                  {program.activities.map((a, i) => (
                    <li key={a} className="flex gap-4 border-b border-black/10 py-3.5">
                      <span className="mt-0.5 font-mono text-[9px] text-terracottaInk">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-[13.5px] leading-relaxed text-ink/80">{a}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="eyebrow text-ink/58">{t.programs.drawer.outcomes}</h4>
                <ul className="mt-3 space-y-2.5">
                  {program.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-ink/80">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest text-alabaster">
                        <Check className="h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow text-ink/58">{t.programs.drawer.partners}</h4>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">{program.partners}</p>
                </div>
                <div>
                  <h4 className="eyebrow text-ink/58">{t.programs.drawer.targets}</h4>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">{program.targets}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/72">SDG</span>
                {program.sdgs.map((s) => (
                  <span key={s} className="border border-black/20 px-2.5 py-1 font-mono text-[10px] text-forest">
                    {s}
                  </span>
                ))}
              </div>

              <div className="border-t border-black/15 pt-6">
                <button
                  type="button"
                  onClick={discuss}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-terracotta px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-forest sm:w-auto"
                >
                  {t.programs.drawer.discuss}
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </Drawer>
    </section>
  )
}

function FilterChip({
  active,
  onClick,
  children,
  accent,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
  accent?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex shrink-0 items-center gap-2 border px-3 py-2 font-sans text-[11.5px] transition-colors duration-300 ${
        active
          ? 'border-ink bg-ink text-alabaster'
          : 'border-black/15 bg-white/30 text-ink/72 hover:border-ink/40 hover:text-ink'
      }`}
    >
      {accent && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: active ? '#F6F4EF' : accent }} aria-hidden="true" />}
      {children}
    </button>
  )
}
