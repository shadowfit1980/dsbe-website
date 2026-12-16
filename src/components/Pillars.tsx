import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images, imageSources } from '../content/images'
import { PillarDiagram } from './PillarDiagram'
import { Reveal, SectionHead } from './ui'

const accents = ['#D96636', '#A9805B', '#5F7F6F', '#123527']
const accentText = ['#A8471F', '#7A5736', '#3D5C4C', '#123527']
const visuals = [images.vocational, images.reconstruction, images.community, images.solar]

export function Pillars() {
  const { t, isRtl } = useLanguage()
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="pillars" className="relative overflow-hidden bg-alabaster py-20 sm:py-24 lg:py-28" aria-labelledby="pillars-title">
      <div className="shell">
        <SectionHead
          label={t.pillars.label}
          index="03 / 09"
          title={<span id="pillars-title">{t.pillars.title}</span>}
          intro={t.pillars.intro}
        />

        <div className="mt-12 border-t border-black/20 lg:mt-16">
          {t.pillars.items.map((pillar, i) => {
            const open = active === i
            const accent = accents[i]
            return (
              <div key={pillar.number} className="relative border-b border-black/15">
                <h3>
                  <button
                    type="button"
                    onClick={() => setActive(open ? -1 : i)}
                    aria-expanded={open}
                    aria-controls={`pillar-panel-${i}`}
                    id={`pillar-trigger-${i}`}
                    className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-start transition-colors duration-500 sm:gap-6 sm:py-7 lg:grid-cols-[64px_1fr_auto_auto] lg:gap-8"
                  >
                    {open && (
                      <motion.span
                        layoutId="pillar-accent"
                        className="absolute inset-y-0 start-0 w-[2px]"
                        style={{ backgroundColor: accent }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="font-mono text-[11px] tracking-[0.16em] transition-colors duration-500"
                      style={{ color: open ? accentText[i] : 'rgba(16,18,17,0.62)' }}
                    >
                      {pillar.number}
                    </span>

                    <span className="min-w-0">
                      <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span
                          className={`font-display text-[clamp(1.25rem,2.6vw,2.05rem)] font-medium leading-tight tracking-tight transition-colors duration-500 ${
                            open ? 'text-ink' : 'text-ink/80 group-hover:text-ink'
                          }`}
                        >
                          {pillar.name}
                        </span>
                        <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-ink/58 sm:inline">
                          {pillar.tagline}
                        </span>
                      </span>
                    </span>

                    <span className="hidden items-center gap-2 lg:flex">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/58">
                        {pillar.goals.length} {t.pillars.goalsLabel}
                      </span>
                    </span>

                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ${
                        open ? 'rotate-180 border-transparent text-alabaster' : 'border-black/20 text-ink/68 group-hover:border-ink'
                      }`}
                      style={open ? { backgroundColor: accent } : undefined}
                      aria-hidden="true"
                    >
                      {open ? <Minus className="h-4 w-4" strokeWidth={1.5} /> : <Plus className="h-4 w-4" strokeWidth={1.5} />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="panel"
                      id={`pillar-panel-${i}`}
                      role="region"
                      aria-labelledby={`pillar-trigger-${i}`}
                      initial={reduce ? undefined : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:gap-10 lg:pb-12">
                        <div className="lg:col-span-6 lg:ps-16">
                          <p className="max-w-[52ch] text-[14.5px] leading-relaxed text-ink/72">{pillar.description}</p>

                          <div className="mt-7">
                            <p className="eyebrow text-ink/58">{t.pillars.goalsLabel}</p>
                            <div className="mt-4 border-t border-black/15">
                              {pillar.goals.map((goal) => (
                                <div key={goal.code} className="border-b border-black/15 py-5 last:border-b-0">
                                  <div className="flex items-baseline gap-4">
                                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: accentText[i] }}>
                                      {goal.code}
                                    </span>
                                    <h4 className="font-display text-[15px] font-medium leading-snug text-ink">{goal.title}</h4>
                                  </div>
                                  <p className="mt-2.5 max-w-[62ch] ps-0 text-[13.5px] leading-relaxed text-ink/68 sm:ps-[62px]">
                                    {goal.body}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-7">
                            <p className="eyebrow text-ink/58">{t.pillars.targetsLabel}</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {pillar.targets.map((target) => (
                                <li
                                  key={target}
                                  className="border border-black/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink/72"
                                >
                                  {target}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="lg:col-span-6">
                          <div className="relative aspect-[16/10] overflow-hidden bg-forest/5">
                            <img
                              src={`${import.meta.env.BASE_URL}images/${visuals[i]}`}
                              srcSet={imageSources(visuals[i])}
                              sizes="(min-width: 1024px) 45vw, 90vw"
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
                            <div className="absolute bottom-3 start-3 flex items-center gap-2 border border-white/25 bg-obsidian/45 px-3 py-1.5 backdrop-blur-md">
                              <span className="h-1 w-1 rounded-full" style={{ backgroundColor: accent }} />
                              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-alabaster/85">
                                {pillar.number} · {pillar.name}
                              </span>
                            </div>
                            <div className="absolute end-3 top-3 h-20 w-20 border border-white/20 bg-alabaster/90 p-2.5 text-forest">
                              <PillarDiagram pillar={i + 1} />
                            </div>
                          </div>

                          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                              <p className="eyebrow text-ink/58">{t.pillars.deliverablesLabel}</p>
                              <ul className="mt-3 space-y-2">
                                {pillar.deliverables.map((d) => (
                                  <li key={d} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink/80">
                                    <span className="mt-1.5 h-1 w-1 shrink-0" style={{ backgroundColor: accent }} aria-hidden="true" />
                                    {d}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="eyebrow text-ink/58">{t.pillars.sdgLabel}</p>
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {pillar.sdgs.map((sdg) => (
                                  <span
                                    key={sdg}
                                    className="inline-flex h-9 min-w-9 items-center justify-center border border-black/20 px-2 font-mono text-[10px] tracking-[0.06em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-alabaster"
                                  >
                                    {sdg}
                                  </span>
                                ))}
                              </div>
                              <p className="mt-4 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-ink/72">
                                {isRtl ? 'أهداف التنمية المستدامة' : 'Sustainable Development Goals'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/58">
            {isRtl ? 'المادة 1 · النظام الأساسي' : 'Article 1 · Statutes'}
          </p>
          <a
            href="#programs"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-terracottaInk"
          >
            {t.nav.programs}
            <span className="h-px w-8 bg-terracotta transition-all duration-500 group-hover:w-12" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
