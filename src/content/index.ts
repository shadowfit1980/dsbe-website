import { de } from './de'
import { en } from './en'
import { ar } from './ar'
import type { Copy, Lang } from './types'

export const content: Record<Lang, Copy> = { de, en, ar }

export const languages: { id: Lang; label: string; name: string }[] = [
  { id: 'de', label: 'DE', name: 'Deutsch' },
  { id: 'ar', label: 'AR', name: 'العربية' },
  { id: 'en', label: 'EN', name: 'English' },
]

export type { Copy, Lang }
