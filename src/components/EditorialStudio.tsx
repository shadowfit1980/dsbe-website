import { useRef, useState } from 'react'
import { Download, FileUp, RotateCcw, WandSparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { experience } from '../content/experience'
import { downloadText, isSiteData, site } from '../lib/site'
import { GridLines, Reveal, SectionHead } from './ui'

type Draft = typeof site

export function EditorialStudio() {
  const { lang } = useLanguage()
  const copy = experience[lang]
  const fileRef = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState<Draft>(() => structuredClone(site))
  const [message, setMessage] = useState('')
  const [open, setOpen] = useState(false)

  function updateContact(key: keyof Draft['contact'], value: string) {
    setDraft((current) => ({ ...current, contact: { ...current.contact, [key]: value } }))
    setMessage('')
  }

  function exportDraft() {
    downloadText('dsbe-site.json', JSON.stringify(draft, null, 2), 'application/json;charset=utf-8')
    setMessage(copy.valid)
  }

  function importDraft(file: File) {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const value: unknown = JSON.parse(String(reader.result))
        if (!isSiteData(value)) throw new Error('invalid')
        setDraft(value)
        setMessage(copy.valid)
      } catch {
        setMessage(copy.badFile)
      }
    }
    reader.readAsText(file)
  }

  return (
    <section id="studio" className="relative overflow-hidden bg-obsidian py-16 text-alabaster sm:py-20" aria-labelledby="studio-title">
      <GridLines tone="dark" count={6} />
      <div className="shell relative">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="group flex w-full items-center justify-between border-t border-white/20 pt-4 text-start">
          <span className="eyebrow inline-flex items-center gap-3 text-sage"><WandSparkles className="h-3.5 w-3.5 text-terracotta" />{lang === 'ar' ? 'مساحة التحرير' : lang === 'de' ? 'Redaktionsstudio' : 'Editorial studio'}</span>
          <span className="font-mono text-[9px] text-sage/60">LOCAL / JSON</span>
        </button>
        {open && <div className="mt-8"><SectionHead label={lang === 'ar' ? 'أداة إعداد محلية' : lang === 'de' ? 'Lokales Vorbereitungswerkzeug' : 'Local preparation tool'} index="EDITORIAL" title={<span id="studio-title">{lang === 'ar' ? 'حدّث البيانات العامة دون لوحة خلفية.' : lang === 'de' ? 'Öffentliche Angaben ohne Backend pflegen.' : 'Maintain public details without a backend.'}</span>} intro={copy.studioIntro} tone="dark" />
          <Reveal className="mt-10 border border-white/15 bg-white/[0.035] p-5 sm:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              {([
                ['facebook', 'Facebook URL'], ['instagram', 'Instagram URL'], ['linkedin', 'LinkedIn URL'], ['phone', lang === 'ar' ? 'رقم الهاتف' : 'Phone'],
              ] as const).map(([key, label]) => <label key={key}><span className="field-label text-sage/75">{label}</span><input className="studio-field" value={draft.contact[key]} onChange={(e) => updateContact(key, e.target.value)} placeholder={key === 'phone' ? '—' : 'https://'} /></label>)}
              <label className="md:col-span-2"><span className="field-label text-sage/75">Form endpoint · HTTPS only</span><input className="studio-field" value={draft.formEndpoint} onChange={(e) => setDraft(current => ({ ...current, formEndpoint: e.target.value }))} placeholder="https://your-form-service.example/endpoint" /></label>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
              <button type="button" onClick={exportDraft} className="inline-flex min-h-[44px] items-center gap-2 bg-terracotta px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-alabaster hover:bg-alabaster hover:text-ink"><Download className="h-3.5 w-3.5" />{copy.save}</button>
              <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-sage hover:border-terracotta hover:text-alabaster"><FileUp className="h-3.5 w-3.5" />{copy.import}</button>
              <button type="button" onClick={() => { setDraft(structuredClone(site)); setMessage(copy.resetDone) }} className="inline-flex min-h-[44px] items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-sage/70 hover:text-alabaster"><RotateCcw className="h-3.5 w-3.5" />{copy.reset}</button>
              <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => e.target.files?.[0] && importDraft(e.target.files[0])} />
            </div>
            {message && <p aria-live="polite" className="mt-5 border-s-2 border-terracotta ps-3 text-xs text-sage/80">{message}</p>}
            <p className="mt-6 max-w-[80ch] text-[11px] leading-relaxed text-sage/60">{copy.studioHelp}</p>
          </Reveal>
        </div>}
      </div>
    </section>
  )
}
