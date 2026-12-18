import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown, Download, ExternalLink, FileCheck2, LockKeyhole, Mail, MessageCircle, ShieldCheck, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { experience } from '../content/experience'
import { downloadText, emailLink, sendMessage } from '../lib/site'
import { GridLines, Reveal, SectionHead } from './ui'

const demoScores = [5, 4, 5]

export function Feedback() {
  const { lang, isRtl } = useLanguage()
  const copy = experience[lang]
  const reduce = useReducedMotion()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [type, setType] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<'idle' | 'prepared' | 'sent' | 'error'>('idle')
  const [busy, setBusy] = useState(false)
  const [policyOpen, setPolicyOpen] = useState(false)

  const subject = `${copy.feedback} · DSBE`
  const emailBody = useMemo(() => [
    `${copy.type}: ${copy.types[type]}`,
    `${copy.rating}: ${rating}/5`,
    name ? `${copy.name}: ${name}` : '',
    email ? `${copy.email}: ${email}` : '',
    '',
    message,
  ].filter(Boolean).join('\n'), [copy, type, rating, name, email, message])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (rating < 1 || message.trim().length < 10 || !consent || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      setStatus('error')
      return
    }
    setBusy(true)
    setStatus('idle')
    try {
      const accepted = await sendMessage({ type: 'feedback', category: copy.types[type], rating, name, email, message, language: lang })
      if (accepted) {
        setStatus('sent')
      } else {
        setStatus('prepared')
      }
    } catch {
      setStatus('error')
    } finally {
      setBusy(false)
    }
  }

  function reset() {
    setStatus('idle')
    setRating(0)
    setName('')
    setEmail('')
    setMessage('')
    setConsent(false)
  }

  return (
    <>
      <a href="#feedback" className="feedback-beacon fixed bottom-5 end-5 z-40 hidden items-center gap-2 rounded-full border border-terracotta/60 bg-obsidian/90 px-4 py-3 text-[10px] uppercase tracking-[0.1em] text-alabaster shadow-xl backdrop-blur-md transition-colors hover:bg-terracotta sm:inline-flex"><MessageCircle className="h-3.5 w-3.5 text-terracottaLight" />{copy.feedback}</a>
      <section id="feedback" className="feedback-section grain relative overflow-hidden bg-forest py-20 text-alabaster sm:py-24 lg:py-32" aria-labelledby="feedback-title">
        <GridLines tone="dark" count={7} />
        <div className="feedback-glow pointer-events-none absolute -end-40 top-20 h-[520px] w-[520px] rounded-full border border-white/10" aria-hidden="true" />
        <div className="feedback-glow feedback-glow-alt pointer-events-none absolute -start-40 bottom-10 h-[360px] w-[360px] rounded-full border border-terracotta/30" aria-hidden="true" />
        <div className="shell relative">
          <SectionHead label={copy.feedback} index="09 / 09" title={<span id="feedback-title">{copy.feedbackTitle}</span>} intro={copy.feedbackIntro} tone="dark" />

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                  <p className="eyebrow text-terracottaLight">{copy.sample}</p>
                  <span className="font-mono text-[9px] text-sage/70">01—03</span>
                </div>
              </Reveal>
              <div className="mt-5 space-y-3">
                {copy.quotes.map((quote, index) => (
                  <Reveal key={quote} delay={index * 0.08}>
                    <motion.article whileHover={reduce ? undefined : { x: isRtl ? -8 : 8 }} className="group border border-white/15 bg-white/[0.035] p-5 transition-colors hover:border-terracotta/60 hover:bg-white/[0.07]">
                      <div className="flex items-center justify-between gap-4">
                       <div className="flex gap-0.5" role="img" aria-label={`${demoScores[index]} / 5`}>
                          {Array.from({ length: 5 }, (_, star) => <Star key={star} className={`h-3.5 w-3.5 ${star < demoScores[index] ? 'fill-terracotta text-terracotta' : 'text-sage/30'}`} aria-hidden="true" />)}
                        </div>
                        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-sage/60">{copy.sample}</span>
                      </div>
                      <p className="mt-4 max-w-[38ch] font-display text-[17px] leading-snug text-alabaster/90">“{quote}”</p>
                      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-sage/65">{copy.roles[index]}</p>
                    </motion.article>
                  </Reveal>
                ))}
              </div>
              <p className="mt-5 border-s-2 border-terracotta ps-4 text-[11px] leading-relaxed text-sage/80">{copy.sampleNote}</p>
            </div>

            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="feedback-form-shell relative overflow-hidden border border-white/20 bg-alabaster p-5 text-ink sm:p-8">
                <div className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full border border-forest/10" aria-hidden="true" />
                <div className="flex items-start justify-between gap-5 border-b border-black/15 pb-5">
                  <div><p className="eyebrow text-terracottaInk">{copy.feedback}</p><h3 className="mt-2 font-display text-2xl tracking-tight sm:text-3xl">{copy.write}</h3></div>
                  <span className="flex h-10 w-10 items-center justify-center border border-black/15 text-forest"><ShieldCheck className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" /></span>
                </div>
                {status === 'sent' ? (
                  <div className="flex min-h-[420px] flex-col justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-alabaster"><Check className="h-6 w-6" /></span>
                    <h3 className="mt-6 display-md">{copy.sent}</h3>
                    <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink/70">{copy.preparedBody}</p>
                    <button type="button" onClick={reset} className="mt-7 self-start border-b border-terracotta pb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-terracottaInk">{copy.edit}</button>
                  </div>
                ) : status === 'prepared' ? (
                  <div className="flex min-h-[420px] flex-col justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-terracotta text-alabaster"><Mail className="h-6 w-6" /></span>
                    <h3 className="mt-6 display-md">{copy.prepared}</h3>
                    <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink/70">{copy.preparedBody}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a href={emailLink(subject, emailBody)} className="inline-flex min-h-[48px] items-center gap-3 bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-alabaster hover:bg-terracotta"><ExternalLink className="h-3.5 w-3.5" />{copy.openMail}</a>
                      <button type="button" onClick={() => downloadText('dsbe-feedback.txt', emailBody)} className="inline-flex min-h-[48px] items-center gap-3 border border-black/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] hover:bg-sage"><Download className="h-3.5 w-3.5" />{copy.download}</button>
                    </div>
                    <button type="button" onClick={reset} className="mt-5 self-start border-b border-terracotta pb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-terracottaInk">{copy.edit}</button>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate className="relative mt-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="sm:col-span-2"><span className="field-label">{copy.type}</span><select className="field" value={type} onChange={(e) => setType(Number(e.target.value))}>{copy.types.map((item, index) => <option key={item} value={index}>{item}</option>)}</select></label>
                      <fieldset className="sm:col-span-2"><legend className="field-label">{copy.rating} <span className="text-terracotta">· {rating || '—'} {copy.star}</span></legend><div className="mt-3 flex gap-2" onMouseLeave={() => setHoverRating(0)}>{Array.from({ length: 5 }, (_, index) => { const value = index + 1; const active = value <= (hoverRating || rating); return <button key={value} type="button" onMouseEnter={() => setHoverRating(value)} onFocus={() => setHoverRating(value)} onClick={() => setRating(value)} aria-label={`${value} ${copy.star}`} aria-pressed={rating === value} className="feedback-star flex h-11 w-11 items-center justify-center border border-black/15 transition-colors hover:border-terracotta"><Star className={`h-5 w-5 ${active ? 'fill-terracotta text-terracotta' : 'text-ink/30'}`} /></button> })}</div></fieldset>
                      <label><span className="field-label">{copy.name}</span><input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
                      <label><span className="field-label">{copy.email}</span><input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
                      <label className="sm:col-span-2"><span className="field-label">{copy.message}</span><textarea required minLength={10} rows={5} className="field resize-none" placeholder={copy.messageHint} value={message} onChange={(e) => setMessage(e.target.value)} /></label>
                    </div>
                    <label className="mt-5 flex items-start gap-3 text-[11px] leading-relaxed text-ink/70"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#D96636]" /><span>{copy.consent}</span></label>
                    {status === 'error' && <p role="alert" className="mt-4 border border-terracotta/40 bg-terracotta/[0.07] px-3 py-2 text-[11px] text-terracottaInk">{copy.invalid}</p>}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5"><button disabled={busy} type="submit" className="inline-flex min-h-[48px] items-center gap-3 bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-alabaster hover:bg-terracotta disabled:cursor-wait disabled:opacity-60">{busy ? copy.prepare : copy.send}<Mail className="h-3.5 w-3.5" /></button><button type="button" onClick={() => setPolicyOpen(!policyOpen)} className="inline-flex items-center gap-2 text-[11px] text-ink/60 hover:text-terracottaInk"><LockKeyhole className="h-3.5 w-3.5" />{copy.privacy}</button></div>
                    <AnimatePresence initial={false}>{policyOpen && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 overflow-hidden border-s-2 border-forest ps-3 text-[11px] leading-relaxed text-ink/65">{copy.safety}</motion.p>}</AnimatePresence>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <TrustCentre />
    </>
  )
}

function TrustCentre() {
  const { lang } = useLanguage()
  const copy = experience[lang]
  const [open, setOpen] = useState<number | null>(null)
  const cards = [
    { icon: FileCheck2, title: copy.documents, body: copy.docsNote, items: [copy.summary, copy.officialPending, copy.evidencePending] },
    { icon: ShieldCheck, title: copy.team, body: copy.teamBody, items: [copy.pending, copy.reports, copy.reportsBody] },
    { icon: LockKeyhole, title: copy.policies, body: copy.policyBody, items: [copy.analytics, copy.analyticsBody, copy.policyForms] },
  ]
  return (
    <section id="trust" className="relative overflow-hidden bg-alabaster py-20 sm:py-24 lg:py-28" aria-labelledby="trust-title">
      <div className="shell relative"><SectionHead label={copy.trust} index="10 / 10" title={<span id="trust-title">{copy.trustTitle}</span>} intro={copy.trustIntro} />
         <div className="mt-12 grid gap-4 md:grid-cols-3">{cards.map(({ icon: Icon, title, body, items }, index) => <Reveal key={title} delay={index * 0.08}><article className={`trust-card ${open === index ? 'trust-card-open' : ''}`}><button type="button" className="flex w-full items-start justify-between gap-4 text-start" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} aria-labelledby={`trust-title-${index}`}><span className="flex h-11 w-11 items-center justify-center border border-forest/20 text-forest"><Icon className="h-5 w-5" strokeWidth={1.3} /></span><ChevronDown className={`mt-2 h-4 w-4 text-terracotta transition-transform ${open === index ? 'rotate-180' : ''}`} /></button><h3 id={`trust-title-${index}`} className="mt-7 font-display text-xl tracking-tight">{title}</h3><p className="mt-3 text-[13px] leading-relaxed text-ink/68">{body}</p><AnimatePresence initial={false}>{open === index && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden"><ul className="mt-6 space-y-3 border-t border-black/15 pt-5">{items.map(item => <li key={item} className="flex gap-2 text-[11px] leading-relaxed text-ink/70"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />{item}</li>)}</ul></motion.div>}</AnimatePresence></article></Reveal>)}</div>
        <Faq />
      </div>
    </section>
  )
}

function Faq() {
  const { lang } = useLanguage()
  const copy = experience[lang]
  const [open, setOpen] = useState<number | null>(null)
  return <div className="mt-14 border-t border-black/20 pt-5"><p className="eyebrow text-forest">{copy.faq}</p><div className="mt-5 divide-y divide-black/15 border-b border-black/15">{copy.questions.map((question, index) => <div key={question}><button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-6 py-5 text-start font-display text-lg text-ink"><span>{question}</span><ChevronDown className={`h-4 w-4 shrink-0 text-terracotta transition-transform ${open === index ? 'rotate-180' : ''}`} /></button><AnimatePresence initial={false}>{open === index && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="max-w-[70ch] overflow-hidden pb-5 text-[13px] leading-relaxed text-ink/68">{copy.answers[index]}</motion.p>}</AnimatePresence></div>)}</div></div>
}
