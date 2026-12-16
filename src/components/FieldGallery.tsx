import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { regionalPhotos, visualCopy } from '../content/visual'
import { imageSources } from '../content/images'
import { Cta, Drawer, GridLines, Reveal } from './ui'

export function FieldGallery() {
  const { lang, isRtl } = useLanguage()
  const copy = visualCopy[lang]
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const photo = regionalPhotos[active]
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const wordX = useTransform(scrollYProgress, [0, 1], isRtl ? [-70, 70] : [70, -70])
  const change = (step: number) => setActive((current) => (current + step + regionalPhotos.length) % regionalPhotos.length)

  return (
    <section ref={ref} id="field-gallery" className="grain relative isolate overflow-hidden bg-obsidian py-20 text-alabaster sm:py-24 lg:py-28" aria-labelledby="gallery-title">
      <GridLines count={6} />
      <motion.span style={reduce ? undefined : { x: wordX }} aria-hidden="true" className="gallery-outline pointer-events-none absolute -top-10 start-4 select-none font-display text-[clamp(9rem,25vw,24rem)] leading-none tracking-tightest">
        {isRtl ? 'الحياة' : 'LEVANT'}
      </motion.span>
      <div className="shell relative">
        <Reveal className="flex items-center justify-between gap-5 border-t border-white/25 pt-4">
          <p className="eyebrow flex items-center gap-3 text-sage"><span className="h-1.5 w-1.5 bg-terracotta" />{copy.label}</p>
          <span className="font-mono text-[10px] tracking-[0.18em] text-sage/80">{copy.essay} / <bdi dir="ltr">01—07</bdi></span>
        </Reveal>
        <div className="mt-12 grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal><h2 id="gallery-title" className="display-lg whitespace-pre-line">{copy.title}</h2></Reveal>
            <Reveal delay={0.1}><p className="mt-6 max-w-[39ch] text-sm leading-relaxed text-sage/85">{copy.intro}</p></Reveal>
            <div className="my-9 h-px bg-white/20" />
            <div className="flex items-center gap-5">
              <span dir="ltr" className="font-display text-6xl tracking-tightest text-terracotta" aria-hidden="true">{String(active + 1).padStart(2, '0')}<span className="ms-1 align-top font-mono text-xs text-sage/70">/07</span></span>
              <div className="flex gap-2">
                <button type="button" onClick={() => change(-1)} aria-label={copy.previous} className="gallery-arrow"><ArrowLeft className="h-4 w-4 rtl:rotate-180" /></button>
                <button type="button" onClick={() => change(1)} aria-label={copy.next} className="gallery-arrow"><ArrowRight className="h-4 w-4 rtl:rotate-180" /></button>
              </div>
            </div>
            <p className="mt-6 max-w-[43ch] text-[11px] leading-relaxed text-sage/80">{copy.note}</p>
            <a href={`${import.meta.env.BASE_URL}image-credits.html`} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-flex items-center gap-2 text-xs text-sage">{copy.credits}<ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" /></a>
          </div>
          <Reveal delay={0.12} className="min-w-0 lg:col-span-8">
            <figure>
              <button type="button" onClick={() => setOpen(true)} className="gallery-stage group relative block aspect-[4/3] w-full overflow-hidden bg-forest text-start sm:aspect-[16/11]">
                <span className="sr-only">{copy.explore}: </span>
                <AnimatePresence initial={false} mode="sync">
                  <motion.img
                    key={photo.id}
                    src={`${import.meta.env.BASE_URL}images/${photo.id}.webp`}
                    srcSet={imageSources(`${photo.id}.webp`)}
                    sizes="(min-width: 1024px) 60vw, 90vw"
                    alt={copy.descriptions[active]}
                    loading="lazy"
                    width={1600}
                    height={1067}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.07, clipPath: 'inset(0 0 100% 0)' }}
                    animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
                <span className="absolute start-5 top-5 border border-white/25 bg-obsidian/75 px-3 py-2 font-mono text-[10px] text-alabaster">{copy.locations[active]}</span>
                <span className="absolute bottom-5 end-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-obsidian/50 text-alabaster transition-colors group-hover:bg-terracotta"><Expand className="h-4 w-4" /></span>
                <span aria-hidden="true" className="absolute bottom-5 start-5 font-mono text-[10px] tracking-[0.2em] text-alabaster">DSBE / {copy.context}</span>
              </button>
              <figcaption className="mt-5 flex min-h-[60px] items-start justify-between gap-6" aria-live="polite" aria-atomic="true">
                <div><h3 className="font-display text-xl sm:text-2xl">{copy.subjects[active]}</h3><p className="mt-2 text-xs leading-relaxed text-sage/85">{copy.locations[active]}</p></div>
                <span dir="ltr" className="max-w-[22ch] text-end font-mono text-[9px] leading-relaxed text-sage/80">© {photo.author}<br />{photo.license}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="mt-10 grid grid-cols-4 gap-2 border-t border-white/20 pt-6 sm:grid-cols-7 sm:gap-3" role="group" aria-label={copy.label}>
          {regionalPhotos.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={active === i} aria-label={`0${i + 1} — ${copy.view}: ${copy.subjects[i]}`} onClick={() => setActive(i)} className={`gallery-thumb group relative aspect-[4/3] overflow-hidden border-2 transition-colors ${active === i ? 'border-terracotta' : 'border-transparent hover:border-white/60'}`}>
              <img src={`${import.meta.env.BASE_URL}images/${item.id}-320.webp`} alt="" loading="lazy" width={240} height={180} className={`h-full w-full object-cover transition duration-500 ${active === i ? 'opacity-100' : 'opacity-55 group-hover:opacity-100'}`} />
              <span dir="ltr" className="absolute bottom-1 start-1 bg-obsidian/80 px-1.5 py-0.5 font-mono text-[9px] text-alabaster">0{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
      <Drawer open={open} onClose={close} titleId="gallery-photo-title" closeLabel={copy.close}>
        <div className="relative bg-obsidian">
          <img src={`${import.meta.env.BASE_URL}images/${photo.id}.webp`} alt={copy.descriptions[active]} width={1600} height={1067} className="max-h-[65svh] w-full object-contain" />
          <button type="button" data-drawer-close onClick={close} aria-label={copy.close} className="absolute end-4 top-4 flex h-12 w-12 items-center justify-center border border-white/40 bg-obsidian/85 text-alabaster"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6 text-ink sm:p-10">
          <p className="eyebrow text-terracottaInk">{copy.locations[active]}</p>
          <h2 id="gallery-photo-title" className="mt-5 font-display text-3xl">{copy.subjects[active]}</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">{copy.descriptions[active]}</p>
          <p dir="ltr" className="mt-5 font-mono text-xs text-forest">© {photo.author} · {photo.license}</p>
          <p className="mt-5 border-t border-black/20 pt-5 text-xs leading-relaxed text-ink/80">{copy.note}</p>
          <a href={`${import.meta.env.BASE_URL}image-credits.html#${photo.id}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-terracottaInk underline underline-offset-4">{copy.source}<ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></a>
          <div className="mt-8"><Cta href="#programs" variant="ghost" onClick={close}>{copy.project}</Cta></div>
        </div>
      </Drawer>
    </section>
  )
}
