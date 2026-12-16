import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

interface Prefill {
  pillar?: number
  track?: string
  program?: string
}

interface SiteContextValue {
  prefill: Prefill
  requestInquiry: (data?: Prefill) => void
}

const SiteContext = createContext<SiteContextValue | null>(null)

export function SiteProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<Prefill>({})

  const requestInquiry = useCallback((data?: Prefill) => {
    setPrefill(data ?? {})
    window.setTimeout(() => {
      const target = document.getElementById('inquiry-form') ?? document.getElementById('grants')
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
    window.setTimeout(() => {
      document.getElementById('inquiry-form')?.focus({ preventScroll: true })
    }, 750)
  }, [])

  const value = useMemo(() => ({ prefill, requestInquiry }), [prefill, requestInquiry])

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used within SiteProvider')
  return ctx
}
