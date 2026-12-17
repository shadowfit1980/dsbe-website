import data from '../content/site.json'

export const site = data
export const siteEmail = 'grants@dsbe-syria.org'
export const pendingChannels = { ar: 'حساباتنا الرسمية قريباً', de: 'Offizielle Kanäle folgen', en: 'Official channels coming soon' }
export const channelNote = { ar: 'سنضيف روابط الحسابات ورقم الهاتف بعد اعتمادها.', de: 'Kontolinks und Telefonnummer folgen nach Bestätigung.', en: 'Account links and a phone number will be added when confirmed.' }
export const feedbackLabel = { ar: 'رأيكم يصنع الفرق', de: 'Ihre Perspektive zählt', en: 'Your perspective matters' }
export const studioLabel = { ar: 'مساحة التحرير', de: 'Redaktionsstudio', en: 'Editorial studio' }
export const evidenceLabel = { ar: 'ملف التوثيق', de: 'Nachweisprofil', en: 'Evidence passport' }
export const targetLabel = { ar: 'أهداف مخططة · ليست نتائج محققة', de: 'Geplante Ziele · keine erzielten Ergebnisse', en: 'Planned targets · not achieved results' }

export function downloadText(name: string, text: string, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const emailLink = (subject: string, body: string) =>
  `mailto:${siteEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export async function sendMessage(payload: Record<string, unknown>) {
  if (!site.formEndpoint) return false
  const response = await fetch(site.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('Delivery was not acknowledged')
  const result: unknown = await response.json()
  if (!result || typeof result !== 'object' || !('accepted' in result) || result.accepted !== true) throw new Error('Delivery was not acknowledged')
  return true
}

export function isSiteData(value: unknown): value is typeof data {
  if (!value || typeof value !== 'object') return false
  const input = value as typeof data
  const validUrl = (entry: unknown) => typeof entry === 'string' && (entry === '' || /^https:\/\//.test(entry))
  return input.version === 1 && typeof input.formEndpoint === 'string' && validUrl(input.formEndpoint) &&
    !!input.contact && validUrl(input.contact.facebook) && validUrl(input.contact.instagram) && validUrl(input.contact.linkedin) &&
    typeof input.contact.phone === 'string' && input.contact.phone.length <= 60 && Array.isArray(input.updates)
}
