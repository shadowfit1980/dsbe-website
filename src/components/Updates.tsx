import { motion } from 'framer-motion'
import { ArrowUpRight, Facebook } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images, imageSources } from '../content/images'
import { GridLines, Reveal, SectionHead } from './ui'
import { visualCopy } from '../content/visual'
import { channelNote, pendingChannels, site } from '../lib/site'

const visuals = [images.meeting, images.studyGroup, images.solar]
const tagColors = ['#D96636', '#A9805B', '#5F7F6F']

export function Updates() {
  const { t, lang } = useLanguage()

  return (
    <section
      id="updates"
      className="grain relative overflow-hidden bg-obsidian py-20 text-alabaster sm:py-24 lg:py-28"
      aria-labelledby="updates-title"
    >
      <GridLines tone="dark" count={6} />
      <div className="shell relative">
        <SectionHead
          label={t.updates.label}
          index="08 / 09"
          title={<span id="updates-title">{t.updates.title}</span>}
          intro={t.updates.intro}
          tone="dark"
        />

        <a href={`${import.meta.env.BASE_URL}image-credits.html`} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-xs text-sage/85">{visualCopy[lang].shortNote}<ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" /></a>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-8 lg:gap-8">
          {t.updates.items.map((item, i) => {
            const managed = site.updates[i]
            const title = managed?.title[lang] ?? item.title
            const excerpt = managed?.body[lang] ?? item.excerpt
            return (
            <Reveal key={item.title} delay={i * 0.08}>
              <a
                href={managed?.href ?? item.href}
                className="group flex h-full flex-col border border-white/15 transition-colors duration-500 hover:border-white/35"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${visuals[i]}`}
                    srcSet={imageSources(visuals[i])}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                    <span
                      className="px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-alabaster"
                      style={{ backgroundColor: tagColors[i] }}
                    >
                      {managed?.illustrative ? (lang === 'ar' ? 'محتوى توضيحي · بانتظار التوثيق' : lang === 'de' ? 'Beispielinhalt · Nachweise ausstehend' : 'Illustrative content · awaiting evidence') : item.tag}
                    </span>
                    <span className="bg-obsidian/45 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-alabaster/90 backdrop-blur-sm">{managed?.date || item.date}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-sage/78">
                    {i === 0 ? 'FIELD DESK' : i === 1 ? 'PROGRAM NOTE' : 'PILOT LOG'}
                  </p>
                  <h3 className="mt-3 font-display text-[17px] font-medium leading-snug tracking-tight text-alabaster">
                    {title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-sage/78">{excerpt}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 font-mono text-[9px] uppercase tracking-[0.12em] text-sage/72 transition-colors group-hover:text-terracotta">
                    {t.updates.readMore}
                    <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8">
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden border border-white/20 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full border border-white/[0.06]" />
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-alabaster">
                <Facebook className="h-5 w-5" strokeWidth={1.2} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-medium tracking-tight text-alabaster">{t.updates.followTitle}</h3>
                <p className="mt-1 max-w-[56ch] text-[12.5px] leading-relaxed text-sage/78">{t.updates.followBody}</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-sage/82 lg:block">@dsbe.syria</span>
              {site.contact.facebook ? <motion.a href={site.contact.facebook} target="_blank" rel="noreferrer noopener" whileHover={{ y: -2 }} className="inline-flex min-h-[46px] items-center gap-2 bg-alabaster px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-terracotta hover:text-alabaster">
                {t.updates.followCta}<ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
              </motion.a> : <span className="inline-flex min-h-[46px] items-center gap-2 border border-white/20 px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.12em] text-sage/65" title={channelNote[lang]}>{pendingChannels[lang]}</span>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
