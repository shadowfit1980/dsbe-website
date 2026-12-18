import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images, imageSources } from '../content/images'
import { visualCopy } from '../content/visual'
import { Cta, GridLines, Stat } from './ui'

export function Hero() {
  const { t, lang } = useLanguage()
  const visual = visualCopy[lang]
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 45])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.15])

  const lineDelay = [0.15, 0.27, 0.39]

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative isolate overflow-hidden bg-obsidian text-alabaster"
      aria-labelledby="hero-title"
    >
      <GridLines tone="dark" count={7} />
      <div className="hero-orbit pointer-events-none absolute -end-32 top-28 h-[650px] w-[650px] rounded-full border border-white/10" aria-hidden="true"><span className="absolute start-1/2 -top-1 h-2 w-2 rounded-full bg-terracotta" /></div>
      <div className="pointer-events-none absolute -end-[18%] top-0 h-[70%] w-[62%] bg-[radial-gradient(ellipse_at_center,rgba(18,53,39,0.55),transparent_68%)]" />
      <div className="pointer-events-none absolute -start-[10%] bottom-0 h-[40%] w-[45%] bg-[radial-gradient(ellipse_at_center,rgba(217,102,54,0.08),transparent_70%)]" />

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-6 pt-[92px] sm:pt-[104px]">
        <div className="grid flex-1 grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-8 lg:py-4">
          {/* ------------------------------------------------ copy */}
          <div className="order-1 lg:col-span-7 lg:pe-8">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/20 pt-4"
            >
              <span className="inline-flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-sage/85 sm:text-[10px]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-terracotta" />
                </span>
                {t.hero.eyebrow}
              </span>
              <span dir="ltr" className="ms-auto hidden font-mono text-[9px] tracking-[0.18em] text-sage/72 sm:block">
                33.5138° N · 36.2765° E
              </span>
            </motion.div>

            <h1
              id="hero-title"
              className="display-xl arabic-display mt-6 max-w-[15ch] text-balance sm:mt-8"
            >
              {t.hero.headline.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${i === 2 ? 'text-terracotta' : 'text-alabaster'}`}
                    initial={reduce ? false : { y: '112%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.05, delay: lineDelay[i], ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mt-5 max-w-[52ch] text-[14.5px] leading-relaxed text-sage/82 sm:text-[15.5px]">
                {t.hero.sub}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <Cta href="#pillars" variant="solid">
                  {t.hero.ctaPrimary}
                </Cta>
                <Cta href="#grants" variant="outline">
                  {t.hero.ctaSecondary}
                </Cta>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-sage/82 sm:text-[10px]">
                <span className="text-sage/85">{t.hero.regLabel}</span>
                <span aria-hidden="true" className="text-terracotta">/</span>
                <span>{t.hero.badgeDate}</span>
                <span aria-hidden="true" className="text-terracotta">/</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                  {t.hero.badgeSeat}
                </span>
              </div>
            </motion.div>
          </div>

          {/* ------------------------------------------------ visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 35, clipPath: 'inset(0 0 12% 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 mt-2 lg:col-span-5 lg:mt-0"
          >
            <div className="hero-photo hero-arch relative aspect-[4/4.4] max-h-[55vh] w-full overflow-hidden border border-white/20 lg:max-h-[49vh]">
              <motion.img
                src={`${import.meta.env.BASE_URL}images/${images.heroPrimary}`}
                srcSet={imageSources(images.heroPrimary)}
                sizes="(min-width: 1024px) 40vw, 90vw"
                alt={t.hero.imageAlt}
                style={reduce ? undefined : { y: imageY, scale: imageScale }}
                className="h-full w-full object-cover"
                loading="eager"
                {...{ fetchpriority: 'high' }}
                width={1600}
                height={1067}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/5 to-obsidian/25" />
              <span className="hero-photo-index absolute end-4 top-1/2 z-[2] -translate-y-1/2 font-mono text-[9px] tracking-[0.2em] text-alabaster/72" aria-hidden="true">01 — 07</span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
                <p className="max-w-[30ch] font-mono text-[9px] uppercase leading-relaxed tracking-[0.13em] text-alabaster/78">
                  {visual.heroCaption}
                </p>
                <span className="shrink-0 font-mono text-[9px] tracking-[0.18em] text-alabaster/78">FIG. 01</span>
              </div>
              <div className="absolute start-4 top-4 flex items-center gap-2 border border-white/25 bg-obsidian/45 px-3 py-1.5 backdrop-blur-md">
                <span className="h-1 w-1 rounded-full bg-terracotta" />
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-alabaster/85">
                  {visual.heroLocation}
                </span>
              </div>
            </div>

            <div className="hero-thumbnails mt-3 grid grid-cols-[1.15fr_1fr] gap-3">
              {[{ src: images.classroom, index: 1 }, { src: images.heroDetail, index: 4 }].map((item, i) => (
                <motion.a
                  key={item.src}
                  href={`${import.meta.env.BASE_URL}#field-gallery`}
                  aria-label={`${visual.locations[item.index]} — ${visual.subjects[item.index]}`}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.65 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative aspect-[2.3/1] overflow-hidden border border-white/20 bg-forest"
                >
                  <img src={`${import.meta.env.BASE_URL}images/${item.src}`} srcSet={imageSources(item.src)} sizes="(min-width: 1024px) 20vw, 45vw" alt={visual.descriptions[item.index]} width={600} height={300} loading="eager" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-obsidian/85 to-transparent" />
                  <span className="absolute bottom-2 start-3 font-mono text-[9px] text-alabaster">{visual.locations[item.index]}</span>
                  <ArrowUpRight className="absolute end-2 top-2 h-4 w-4 text-alabaster rtl:-scale-x-100" aria-hidden="true" />
                </motion.a>
              ))}
            </div>

            <div className="absolute -end-2 -top-3 hidden border border-white/20 bg-obsidian/60 px-3 py-2 backdrop-blur-md md:block lg:-end-4">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-sage/82">REG. NR.</p>
              <p dir="ltr" className="mt-0.5 font-mono text-[11px] tracking-[0.08em] text-alabaster">3185 Q.T.R.</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 lg:mt-5">
              <a href={`${import.meta.env.BASE_URL}image-credits.html`} target="_blank" rel="noopener noreferrer" className="link-underline font-mono text-[9px] text-sage/85">{visual.shortNote} ↗</a>
              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-sage/72">
                <span className="h-px w-8 bg-sage/30" aria-hidden="true" />
                {t.hero.scroll}
                <ArrowDown className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </div>
          </motion.div>
        </div>

        {/* ------------------------------------------------ stats */}
        <motion.div
          style={reduce ? undefined : { opacity: fade }}
          className="relative mt-4 border-t border-white/15 pt-5"
        >
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:gap-x-10">
            {t.hero.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} tone="dark" />
            ))}
          </div>
        </motion.div>
      </div>

      <a
        href="#pillars"
        aria-label={t.hero.ctaPrimary}
        className="absolute end-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-alabaster/78 transition-colors hover:border-terracotta hover:text-terracotta xl:flex"
      >
        <ArrowUpRight className="h-4 w-4 rotate-90 rtl:-scale-x-100" strokeWidth={1.3} aria-hidden="true" />
      </a>
    </section>
  )
}
