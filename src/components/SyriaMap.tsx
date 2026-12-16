import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Crosshair, MapPin, Radio } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { Reveal, SectionHead, Stat } from './ui'

const SYRIA_PATH =
  'M418.5 476.4 L237.9 596 L135.2 551.5 L133.4 550.7 L145.9 533.7 L144.5 487.7 L167.2 426.3 L217.4 383.9 L202.4 339.9 L160.9 334.2 L152.3 248.3 L174.8 202.1 L199.5 177.5 L224.2 152.9 L229.2 90.3 L259.4 112.1 L360.9 80.9 L410 102 L485.9 101.7 L592 59.6 L641.7 61.5 L746.6 44 L699.3 114.1 L648.8 141.8 L657.5 223.8 L622.7 359.5 L418.5 476.4 Z'

const coords: Record<string, { x: number; y: number; label?: [number, number, 'start' | 'end'] }> = {
  'rif-dimashq': { x: 188, y: 462, label: [12, -10, 'start'] },
  aleppo: { x: 268, y: 160, label: [12, -4, 'start'] },
  homs: { x: 227, y: 325, label: [12, 4, 'start'] },
  hama: { x: 230, y: 280, label: [-12, -2, 'end'] },
  latakia: { x: 141, y: 236, label: [-11, -6, 'end'] },
  tartus: { x: 151, y: 307, label: [-11, 12, 'end'] },
  'deir-ez-zor': { x: 543, y: 257, label: [12, 4, 'start'] },
  hasakah: { x: 599, y: 126, label: [12, 2, 'start'] },
  raqqah: { x: 438, y: 188, label: [12, -4, 'start'] },
  idlib: { x: 219, y: 190, label: [-11, -6, 'end'] },
  daraa: { x: 170, y: 561, label: [10, 14, 'start'] },
  suwayda: { x: 214, y: 551, label: [10, 10, 'start'] },
  quneitra: { x: 144, y: 504, label: [-10, 14, 'end'] },
}

const hqId = 'rif-dimashq'
const labelled = new Set(['rif-dimashq', 'aleppo', 'homs', 'hama', 'latakia', 'deir-ez-zor', 'hasakah', 'tartus'])

const nodeColor = (role: string, isHq: boolean) => {
  if (isHq) return '#D96636'
  if (role.includes('Aktiver') || role.includes('Active') || role.includes('نشط')) return '#123527'
  if (role.includes('Pilot') || role.includes('تجريب')) return '#5F7F6F'
  return '#8FA196'
}

export function SyriaMap() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [selected, setSelected] = useState(hqId)

  const region = t.map.items.find((r) => r.id === selected) ?? t.map.items[0]

  return (
    <section id="map" className="relative overflow-hidden bg-sage py-20 sm:py-24 lg:py-28" aria-labelledby="map-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(255,255,255,0.55),transparent_60%)]" />
      <div className="shell relative">
        <SectionHead
          label={t.map.label}
          index="05 / 09"
          title={<span id="map-title">{t.map.title}</span>}
          intro={t.map.intro}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* ------------------------------------------------ map */}
          <Reveal className="lg:col-span-7">
            <div className="relative border border-black/15 bg-[#DCE6DF] p-4 sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-3">
                <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-forest/75">
                  <Radio className="h-3 w-3" strokeWidth={1.4} aria-hidden="true" />
                  {t.map.hqLabel}
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-forest/72">SY · 33°N 38°E</span>
              </div>

              <svg
                viewBox="100 22 656 600"
                className="mt-4 h-auto w-full"
                style={{ direction: 'ltr' }}
                role="group"
                aria-label={`${t.map.label} — ${t.map.hqLabel}`}
              >
                <defs>
                  <pattern id="map-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.9" fill="#123527" opacity="0.12" />
                  </pattern>
                  <clipPath id="syria-clip">
                    <path d={SYRIA_PATH} />
                  </clipPath>
                </defs>

                <rect width="880" height="640" fill="url(#map-dots)" opacity="0.7" />

                <g stroke="#123527" strokeWidth="0.7" opacity="0.08">
                  {[160, 320, 480, 640, 800].map((x) => (
                    <line key={`x${x}`} x1={x} y1="0" x2={x} y2="640" />
                  ))}
                  {[128, 256, 384, 512].map((y) => (
                    <line key={`y${y}`} x1="0" y1={y} x2="880" y2={y} />
                  ))}
                </g>

                <g clipPath="url(#syria-clip)">
                  <rect x="0" y="0" width="880" height="640" fill="#123527" opacity="0.075" />
                  <g stroke="#123527" strokeWidth="0.8" opacity="0.16">
                    <path d="M130 500 L760 500" strokeDasharray="2 8" />
                    <path d="M130 300 L760 300" strokeDasharray="2 8" />
                    <path d="M130 140 L720 140" strokeDasharray="2 8" />
                  </g>
                </g>

                <motion.path
                  d={SYRIA_PATH}
                  fill="none"
                  stroke="#123527"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  initial={reduce ? undefined : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* routes from HQ */}
                {t.map.items
                  .filter((r) => r.id !== hqId)
                  .map((r, i) => {
                    const c = coords[r.id]
                    if (!c) return null
                    return (
                      <motion.line
                        key={`route-${r.id}`}
                        x1={coords[hqId].x}
                        y1={coords[hqId].y}
                        x2={c.x}
                        y2={c.y}
                        stroke="#123527"
                        strokeWidth="0.7"
                        strokeDasharray="2 5"
                        opacity="0.28"
                        initial={reduce ? undefined : { opacity: 0 }}
                        whileInView={{ opacity: 0.28 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.5 + i * 0.05, ease: 'easeOut' }}
                      />
                    )
                  })}

                {/* nodes */}
                {t.map.items.map((r) => {
                  const c = coords[r.id]
                  if (!c) return null
                  const isHq = r.id === hqId
                  const isActive = selected === r.id
                  const color = nodeColor(r.role, isHq)
                  return (
                    <g
                      key={r.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${r.name} — ${r.role}`}
                      aria-pressed={isActive}
                      onClick={() => setSelected(r.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelected(r.id)
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      <title>{`${r.name} — ${r.role}`}</title>
                      <circle cx={c.x} cy={c.y} r="18" fill="transparent" />
                      {isActive && (
                        <circle cx={c.x} cy={c.y} r="13" fill="none" stroke={color} strokeWidth="1" opacity="0.8" />
                      )}
                      {isHq && (
                        <>
                          <motion.circle
                            cx={c.x}
                            cy={c.y}
                            fill="none"
                            stroke="#D96636"
                            strokeWidth="1"
                            initial={{ r: 6, opacity: 0.55 }}
                            animate={reduce ? { r: 14, opacity: 0.25 } : { r: [8, 30], opacity: [0.5, 0] }}
                            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                          />
                          <motion.circle
                            cx={c.x}
                            cy={c.y}
                            fill="none"
                            stroke="#D96636"
                            strokeWidth="1"
                            initial={{ r: 6, opacity: 0.4 }}
                            animate={reduce ? { r: 14, opacity: 0.2 } : { r: [8, 30], opacity: [0.35, 0] }}
                            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut', delay: 1.2 }}
                          />
                        </>
                      )}
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r={isHq ? 6.5 : isActive ? 5.5 : 4}
                        fill={isActive || isHq ? color : '#DCE6DF'}
                        stroke={color}
                        strokeWidth={isActive || isHq ? 1.5 : 1.4}
                        className="transition-all duration-300"
                      />
                      {isHq && <circle cx={c.x} cy={c.y} r="2" fill="#F6F4EF" />}

                      {labelled.has(r.id) && c.label && (
                        <text
                          x={c.x + c.label[0]}
                          y={c.y + c.label[1]}
                          textAnchor={c.label[2]}
                          className="pointer-events-none fill-forest/85 font-mono text-[17px] uppercase tracking-[0.04em] sm:text-[9px] sm:tracking-[0.1em]"
                        >
                          {r.name}
                        </text>
                      )}
                    </g>
                  )
                })}

                {/* coordinates annotation */}
                <g className="fill-forest/45 font-mono text-[8px] tracking-[0.14em]">
                  <text x="118" y="590">32°N</text>
                  <text x="118" y="112">37°N</text>
                  <text x="690" y="595">42°E</text>
                </g>
              </svg>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/10 pt-3">
                <span className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-forest/75">
                  <span className="h-2 w-2 rounded-full bg-terracotta" /> {t.map.hq}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-forest/75">
                  <span className="h-2 w-2 rounded-full bg-forest" /> {t.map.nodesLabel}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-forest/75">
                  <span className="h-2 w-2 rounded-full border border-[#5F7F6F] bg-sage" /> {t.map.reachLabel}
                </span>
                <a
                  href="#programs"
                  className="ms-auto inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-forest/70 hover:text-terracotta"
                >
                  {t.nav.programs}
                  <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* ------------------------------------------------ panel */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col border border-black/15 bg-alabaster">
              <div className="border-b border-black/15 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow inline-flex items-center gap-2 text-forest/75">
                    <Crosshair className="h-3 w-3" strokeWidth={1.4} aria-hidden="true" />
                    {t.map.prioritiesLabel}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/72">3185 Q.T.R.</span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <motion.h3
                      key={region.id}
                      initial={reduce ? undefined : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                      className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-tight text-ink"
                    >
                      {region.name}
                    </motion.h3>
                    <p className="mt-1 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-terracottaInk">
                      <MapPin className="h-3 w-3" strokeWidth={1.4} aria-hidden="true" />
                      {region.role}
                    </p>
                  </div>
                  <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 text-forest/72">
                    <Crosshair className="h-4 w-4" strokeWidth={1.2} aria-hidden="true" />
                  </span>
                </div>

                <motion.p
                  key={`${region.id}-note`}
                  initial={reduce ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="mt-4 max-w-[46ch] text-[13.5px] leading-relaxed text-ink/72"
                >
                  {region.note}
                </motion.p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {region.priorities.map((p) => (
                    <li
                      key={p}
                      className="border border-forest/20 bg-sage/60 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-forest/80"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-b border-black/15 p-4 sm:p-5">
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/72">{t.map.hint}</p>
                <div className="no-scrollbar mt-3 grid grid-cols-2 gap-x-2 gap-y-1">
                  {t.map.items.map((r) => {
                    const isActive = r.id === selected
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelected(r.id)}
                        aria-pressed={isActive}
                        className={`flex items-center gap-2 border px-2 py-1.5 text-start text-[11px] transition-colors ${
                          isActive
                            ? 'border-forest/40 bg-forest text-alabaster'
                            : 'border-transparent text-ink/68 hover:border-black/15 hover:text-ink'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            r.id === hqId ? 'bg-terracotta' : isActive ? 'bg-alabaster' : 'bg-forest/35'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{r.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-auto p-5 sm:p-6">
                <div className="flex items-start gap-3 border border-forest/20 bg-sage/50 p-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/25 text-forest">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.3} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-forest/72">{t.map.reachLabel}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-forest">{t.map.nationwide}</p>
                    <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-forest/70">
                      {t.map.hqLabel} · 3185 Q.T.R.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-black/20 pt-6 sm:grid-cols-3">
          {t.map.stats.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} tone="light" />
          ))}
        </div>
      </div>
    </section>
  )
}
