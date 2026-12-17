import { useEffect, useId, useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useSite } from '../context/SiteContext'
import { GridLines, Reveal, SectionHead } from './ui'
import { emailLink, sendMessage } from '../lib/site'

const pillarAccents = ['#D96636', '#A9805B', '#5F7F6F', '#123527']
const budgetOptions = [
  { value: '25-75', label: '€25k – €75k' },
  { value: '75-150', label: '€75k – €150k' },
  { value: '150-300', label: '€150k – €300k' },
  { value: '300-750', label: '€300k – €750k' },
  { value: '750+', label: '€750k +' },
]

export function Grants() {
  const { t, lang, isRtl } = useLanguage()
  const { prefill, requestInquiry } = useSite()
  const reduce = useReducedMotion()

  const [pillar, setPillar] = useState(1)
  const [trackId, setTrackId] = useState('institutional')
  const [budget, setBudget] = useState(150000)

  const [form, setForm] = useState({
    name: '',
    org: '',
    email: '',
    country: '',
    track: '',
    pillar: '',
    budget: '',
    message: '',
    consent: false,
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [mailto, setMailto] = useState('')
  const [deliveryAccepted, setDeliveryAccepted] = useState(false)
  const formId = useId()

  const track = t.grants.tracks.find((tr) => tr.id === trackId) ?? t.grants.tracks[0]
  const activePillar = t.pillars.items[pillar - 1]
  const reach = useMemo(
    () => Math.round((budget / 1000) * (t.grants.simulator.reachByPillar[String(pillar)] ?? 2.5)),
    [budget, pillar, t.grants.simulator.reachByPillar],
  )
  const locale = lang === 'de' ? 'de-DE' : 'en-US'
  const fmt = (n: number) => n.toLocaleString(locale)

  useEffect(() => {
    if (!prefill || (!prefill.track && !prefill.pillar && !prefill.program)) return
    if (prefill.track) {
      setTrackId(prefill.track)
      setForm((f) => ({ ...f, track: prefill.track ?? f.track }))
    }
    if (prefill.pillar) {
      setPillar(prefill.pillar)
      setForm((f) => ({ ...f, pillar: String(prefill.pillar) }))
    }
    if (prefill.program) {
      setForm((f) => ({
        ...f,
        message: f.message || `${t.programs.details}: ${prefill.program}`,
      }))
    }
  }, [prefill, t.programs.details])

  function applyTrack() {
    setForm((f) => ({ ...f, track: trackId, pillar: String(pillar) }))
    requestInquiry({ track: trackId, pillar })
  }

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    if (error) setError('')
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim() || !form.consent) {
      setError(t.grants.form.required)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(t.grants.form.emailInvalid)
      return
    }
    setError('')
    const selectedTrack = t.grants.tracks.find((tr) => tr.id === form.track)?.title ?? '—'
    const selectedPillar = form.pillar ? t.pillars.items[Number(form.pillar) - 1]?.name : '—'
    const subject = `Partnership inquiry — ${form.org || form.name}`
    const body = [
      `Name: ${form.name}`,
      `Organisation: ${form.org || '—'}`,
      `Email: ${form.email}`,
      `Country: ${form.country || '—'}`,
      `Track: ${selectedTrack}`,
      `Pillar: ${selectedPillar}`,
      `Funding: ${form.budget || '—'}`,
      '',
      form.message,
    ].join('\n')
    try {
      const accepted = await sendMessage({ type: 'partnership-inquiry', ...form, selectedTrack, selectedPillar, language: lang })
      setDeliveryAccepted(accepted)
    } catch {
      setError(lang === 'ar' ? 'تعذّر تأكيد الاستلام. احتفظ بنسخة من الطلب وأرسله بالبريد.' : lang === 'de' ? 'Der Empfang konnte nicht bestätigt werden. Speichern Sie eine Kopie und senden Sie per E-Mail.' : 'Receipt could not be confirmed. Keep a copy and send it by email.')
      return
    }
    setMailto(emailLink(subject, body))
    setSuccess(true)
    window.setTimeout(() => {
      document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 120)
  }

  return (
    <section
      id="grants"
      className="grain relative overflow-hidden bg-forest py-20 text-alabaster sm:py-24 lg:py-28"
      aria-labelledby="grants-title"
    >
      <GridLines tone="dark" count={6} />
      <div className="pointer-events-none absolute -end-40 top-1/4 h-[560px] w-[560px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -start-40 bottom-0 h-[420px] w-[420px] rounded-full border border-white/[0.05]" />

      <div className="shell relative">
        <SectionHead
          label={t.grants.label}
          index="06 / 09"
          title={<span id="grants-title">{t.grants.title}</span>}
          intro={t.grants.intro}
          tone="dark"
        />

        {/* read-up top strip */}
        <Reveal className="mt-10 lg:mt-14">
          <div className="grid grid-cols-1 gap-6 border-y border-white/20 py-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 text-terracotta">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow text-terracottaLight">{t.transparency.verified}</p>
                  <p className="mt-1 font-mono text-[13px] tracking-[0.04em] text-alabaster">3185 Q.T.R.</p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-sage/72">
                    10.11.2026 · Rif Dimashq
                  </p>
                </div>
              </div>
              <h3 className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] font-medium tracking-tight text-alabaster">
                {t.grants.readiness.title}
              </h3>
              <p className="mt-2 max-w-[36ch] text-[13px] leading-relaxed text-sage/72">{t.grants.readiness.sub}</p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2 lg:col-span-8">
              {t.grants.readiness.items.map((item, i) => (
                <div key={item.title} className="border-t border-white/10 py-4 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-terracotta/60 text-terracotta">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="flex items-baseline gap-2 text-[12.5px] font-medium text-alabaster">
                        <span className="font-mono text-[8px] text-sage/78">{String(i + 1).padStart(2, '0')}</span>
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-sage/78">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* tracks */}
        <div className="mt-12 lg:mt-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="display-md max-w-[24ch] text-alabaster">{t.grants.tracksTitle}</h3>
              <p className="mt-2 max-w-[48ch] text-[13px] text-sage/78">{t.grants.tracksSub}</p>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-sage/78">04 TRACKS</span>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {t.grants.tracks.map((tr, i) => {
              const active = trackId === tr.id
              return (
                <Reveal key={tr.id} delay={i * 0.04}>
                  <button
                    type="button"
                    onClick={() => {
                      setTrackId(tr.id)
                      setForm((f) => ({ ...f, track: tr.id }))
                    }}
                    aria-pressed={active}
                    className={`group relative flex h-full w-full flex-col border p-5 text-start transition-colors duration-500 ${
                      active
                        ? 'border-alabaster bg-alabaster text-ink'
                        : 'border-white/20 text-alabaster hover:border-white/45 hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] transition-opacity duration-500"
                      style={{ backgroundColor: pillarAccents[i], opacity: active ? 1 : 0.3 }}
                      aria-hidden="true"
                    />
                    <span className="flex items-center justify-between gap-3">
                      <span className={`font-mono text-[9px] tracking-[0.16em] ${active ? 'text-ink/58' : 'text-sage/72'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                          active ? 'border-forest bg-forest text-alabaster' : 'border-white/25 text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" strokeWidth={2.2} />
                      </span>
                    </span>
                    <span className="mt-6 font-display text-[17px] font-medium leading-tight tracking-tight">{tr.title}</span>
                    <span className={`mt-2 text-[12px] leading-relaxed ${active ? 'text-ink/68' : 'text-sage/78'}`}>
                      {tr.body}
                    </span>
                    <span className={`mt-auto pt-5 font-mono text-[8px] uppercase tracking-[0.12em] ${active ? 'text-ink/68' : 'text-sage/78'}`}>
                      {tr.meta}
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* simulator */}
        <Reveal className="mt-10 lg:mt-14">
          <div className="border border-white/20 bg-alabaster text-ink">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <SlidersHorizontal className="h-4 w-4 text-terracotta" strokeWidth={1.5} aria-hidden="true" />
                <span className="eyebrow text-forest/60">{t.grants.simulator.label}</span>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/72">SIM · 01</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* controls */}
              <div className="p-5 sm:p-7 lg:col-span-5">
                <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-tight tracking-tight text-ink">
                  {t.grants.simulator.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink/72">{t.grants.simulator.sub}</p>

                <div className="mt-6">
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/58">{t.grants.simulator.pillarLabel}</p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label={t.grants.simulator.pillarLabel}>
                    {t.pillars.items.map((p, i) => (
                      <button
                        key={p.number}
                        type="button"
                        onClick={() => setPillar(i + 1)}
                        aria-pressed={pillar === i + 1}
                        className={`flex items-center gap-2 border px-2.5 py-2.5 text-start text-[11px] leading-tight transition-colors ${
                          pillar === i + 1
                            ? 'border-forest bg-forest text-alabaster'
                            : 'border-black/15 text-ink/68 hover:border-black/35 hover:text-ink'
                        }`}
                      >
                        <span className="font-mono text-[8px] opacity-55">{p.number}</span>
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/58">{t.grants.simulator.budgetLabel}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <span className="font-display text-3xl tracking-tightest text-ink">€{fmt(budget)}</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/72">
                      {t.grants.simulator.trackLabel}: {track.title}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={25000}
                    max={750000}
                    step={25000}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="range-input mt-4"
                    aria-label={t.grants.simulator.budgetLabel}
                    aria-valuetext={`€${fmt(budget)}`}
                  />
                  <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-ink/72">
                    <span>€25k</span>
                    <span>€750k</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[75000, 150000, 300000, 500000].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setBudget(v)}
                        className={`border px-2 py-1 font-mono text-[9px] transition-colors ${
                          budget === v ? 'border-terracotta bg-terracotta text-alabaster' : 'border-black/15 text-ink/62 hover:border-ink/40'
                        }`}
                      >
                        €{v / 1000}k
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBudget(150000)
                    setPillar(1)
                    setTrackId('institutional')
                  }}
                  className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/72 underline decoration-black/20 underline-offset-4 hover:text-terracotta"
                >
                  {t.grants.simulator.reset}
                </button>
              </div>

              {/* output */}
              <div className="relative overflow-hidden bg-forest p-5 text-alabaster sm:p-7 lg:col-span-7">
                <div className="pointer-events-none absolute -end-20 -top-24 h-64 w-64 rounded-full border border-white/[0.07]" />
                <div className="flex items-center justify-between gap-3 border-t border-white/20 pt-3">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-sage/82">{t.grants.simulator.outputTitle}</span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-sage/82">
                    {activePillar.number} · {track.meta}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/62">{t.grants.simulator.reach}</p>
                    <motion.p
                      key={reach}
                      initial={reduce ? undefined : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-1 font-display text-[clamp(2.6rem,5vw,4.2rem)] font-medium leading-none tracking-tightest text-alabaster"
                    >
                      ≈ {fmt(reach)}
                    </motion.p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-sage/72">
                      {t.grants.simulator.reachUnit}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/62">{t.grants.simulator.duration}</p>
                      <p className="mt-1 font-mono text-[13px] text-alabaster">
                        {t.grants.simulator.durationByTrack[trackId]} {t.grants.simulator.months}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/62">{t.grants.simulator.cofinancing}</p>
                      <p className="mt-1 text-[12px] leading-snug text-sage/85">{t.grants.simulator.cofinancingByTrack[trackId]}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/62">{t.grants.simulator.deliverables}</p>
                  <ul className="mt-2 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2">
                    {activePillar.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[12px] leading-snug text-sage/82">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-terracotta" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-sage/62">{t.grants.simulator.sdgs}</span>
                  {activePillar.sdgs.map((s) => (
                    <span key={s} className="border border-white/20 px-2 py-0.5 font-mono text-[9px] text-sage/85">
                      {s}
                    </span>
                  ))}
                  <span className="ms-auto font-mono text-[8px] uppercase tracking-[0.12em] text-sage/78">
                    {t.grants.simulator.reporting}: {t.grants.simulator.reportingValue}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={applyTrack}
                    className="group inline-flex min-h-[44px] items-center gap-3 border border-white/30 px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-alabaster transition-colors hover:bg-alabaster hover:text-ink"
                  >
                    {t.grants.simulator.apply}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <p className="max-w-[38ch] text-[9px] leading-relaxed text-sage/78">{t.grants.simulator.disclaimer}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* downloads + form */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-3 border-t border-white/20 pt-4">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
              <span className="eyebrow text-sage/78">{t.grants.downloads.title}</span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-sage/78">{t.grants.downloads.sub}</p>

            <div className="mt-6 border-t border-white/15">
              {t.grants.downloads.items.map((doc) => (
                <a
                  key={doc.href}
                  href={`${import.meta.env.BASE_URL}${doc.href.replace(/^\//, '')}`}
                  download
                  className="group flex items-start gap-3 border-b border-white/15 py-4 transition-colors hover:text-terracotta"
                >
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-sage/82 transition-colors group-hover:text-terracotta" strokeWidth={1.3} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[13.5px] font-medium text-alabaster transition-colors group-hover:text-terracotta">
                      {doc.title}
                    </span>
                    <span className="mt-0.5 block font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-sage/72">
                      {doc.meta}
                    </span>
                  </span>
                  <Download className="mt-1 h-3.5 w-3.5 shrink-0 text-sage/72 transition-colors group-hover:text-terracotta" strokeWidth={1.4} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-4 max-w-[40ch] text-[10px] leading-relaxed text-sage/78">{t.grants.downloads.note}</p>

            <a
              href={`mailto:${t.footer.contact.email}`}
              className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.04em] text-sage/78 hover:text-terracotta"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
              {t.footer.contact.email}
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div
              id="inquiry-form"
              tabIndex={-1}
              className="scroll-mt-24 border border-white/20 bg-alabaster p-5 text-ink outline-none sm:p-8"
            >
              {!success ? (
                <form onSubmit={submit} noValidate>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/15 pb-5">
                    <div>
                      <p className="eyebrow text-terracottaInk">{t.grants.label}</p>
                      <h3 className="mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-tight text-ink">
                        {t.grants.form.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-[12.5px] leading-relaxed text-ink/72">{t.grants.form.sub}</p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center border border-black/15 text-forest/60">
                      <Mail className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    <Field label={t.grants.form.name} required htmlFor={`${formId}-name`}>
                      <input
                        id={`${formId}-name`}
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder={t.grants.form.namePh}
                        autoComplete="name"
                        className="field"
                        required
                      />
                    </Field>
                    <Field label={t.grants.form.org} htmlFor={`${formId}-org`}>
                      <input
                        id={`${formId}-org`}
                        value={form.org}
                        onChange={(e) => update('org', e.target.value)}
                        placeholder={t.grants.form.orgPh}
                        autoComplete="organization"
                        className="field"
                      />
                    </Field>
                    <Field label={t.grants.form.email} required htmlFor={`${formId}-email`}>
                      <input
                        id={`${formId}-email`}
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder={t.grants.form.emailPh}
                        autoComplete="email"
                        className="field"
                        required
                      />
                    </Field>
                    <Field label={t.grants.form.country} htmlFor={`${formId}-country`}>
                      <input
                        id={`${formId}-country`}
                        value={form.country}
                        onChange={(e) => update('country', e.target.value)}
                        placeholder={t.grants.form.countryPh}
                        autoComplete="country-name"
                        className="field"
                      />
                    </Field>
                    <Field label={t.grants.form.track} htmlFor={`${formId}-track`}>
                      <select
                        id={`${formId}-track`}
                        value={form.track}
                        onChange={(e) => update('track', e.target.value)}
                        className="field"
                      >
                        <option value="">—</option>
                        {t.grants.tracks.map((tr) => (
                          <option key={tr.id} value={tr.id}>
                            {tr.title}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label={t.grants.form.pillar} htmlFor={`${formId}-pillar`}>
                      <select
                        id={`${formId}-pillar`}
                        value={form.pillar}
                        onChange={(e) => update('pillar', e.target.value)}
                        className="field"
                      >
                        <option value="">—</option>
                        {t.pillars.items.map((p) => (
                          <option key={p.number} value={String(Number(p.number))}>
                            {p.number} · {p.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label={t.grants.form.budget} htmlFor={`${formId}-budget`}>
                      <select
                        id={`${formId}-budget`}
                        value={form.budget}
                        onChange={(e) => update('budget', e.target.value)}
                        className="field"
                      >
                        <option value="">—</option>
                        {budgetOptions.map((b) => (
                          <option key={b.value} value={b.value}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <div className="hidden sm:block" />
                    <Field label={t.grants.form.message} required htmlFor={`${formId}-message`} className="sm:col-span-2">
                      <textarea
                        id={`${formId}-message`}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        placeholder={t.grants.form.messagePh}
                        rows={4}
                        className="field resize-none"
                        required
                      />
                    </Field>
                  </div>

                  <label className="mt-4 flex cursor-pointer items-start gap-3 text-[11.5px] leading-relaxed text-ink/72">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => update('consent', e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#D96636]"
                      required
                    />
                    <span>{t.grants.form.consent}</span>
                  </label>

                  {error && (
                    <p role="alert" className="mt-4 border border-terracotta/40 bg-terracotta/[0.06] px-3 py-2 text-[11.5px] text-terracottaInk">
                      {error}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5">
                    <button
                      type="submit"
                      className="group inline-flex min-h-[48px] items-center gap-3 bg-ink px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-terracotta"
                    >
                      {t.grants.form.submit}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <p className="font-mono text-[9px] text-ink/72">{t.grants.form.note}</p>
                  </div>
                </form>
              ) : (
                <div className="flex min-h-[380px] flex-col items-start justify-center py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-alabaster">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 display-md text-ink">{t.grants.form.successTitle}</h3>
                   <p className="mt-3 max-w-[50ch] text-[14px] leading-relaxed text-ink/68">{deliveryAccepted ? (lang === 'ar' ? 'تم استلام الطلب عبر خدمة الإرسال المفعّلة. يمكنك الاحتفاظ بنسخة من الرسالة.' : lang === 'de' ? 'Die Anfrage wurde über den aktivierten Empfangsdienst angenommen. Sie können zusätzlich eine Kopie senden.' : 'The enquiry was accepted by the configured receiving service. You can also send yourself a copy.') : t.grants.form.successBody}</p>
                  <a
                    href={mailto}
                    className="mt-6 inline-flex min-h-[48px] items-center gap-3 bg-terracotta px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-forest"
                  >
                    {t.grants.form.successCta}
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <p className="font-mono text-[10px] text-ink/58">{t.grants.form.mailto}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSuccess(false)
                        setError('')
                      }}
                      className="font-mono text-[9px] uppercase tracking-[0.12em] text-terracottaInk underline decoration-terracotta/40 underline-offset-4"
                    >
                      {isRtl ? 'تعديل الطلب' : lang === 'de' ? 'Angaben bearbeiten' : 'Edit request'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  required,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ink/58"
      >
        {label}
        {required && <span className="text-terracottaInk">*</span>}
      </label>
      {children}
    </div>
  )
}
