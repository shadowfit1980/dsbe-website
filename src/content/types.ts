export type Lang = 'de' | 'ar' | 'en'

export type ProgramStatus = 'active' | 'pilot' | 'planning'

export interface NavCopy {
  pillars: string
  programs: string
  map: string
  grants: string
  transparency: string
  cta: string
  menu: string
  close: string
  skip: string
  home: string
}

export interface Stat {
  value: string
  label: string
}

export interface HeroCopy {
  eyebrow: string
  regLabel: string
  headline: string[]
  sub: string
  ctaPrimary: string
  ctaSecondary: string
  badgeDate: string
  badgeSeat: string
  scroll: string
  caption: string
  imageAlt: string
  stats: Stat[]
  ticker: string[]
}

export interface AdvantageItem {
  title: string
  body: string
}

export interface AdvantagesCopy {
  label: string
  title: string
  intro: string
  items: AdvantageItem[]
}

export interface MandateFact {
  k: string
  v: string
}

export interface MandateCopy {
  label: string
  quote: string
  body: string
  signatureName: string
  signatureRole: string
  facts: MandateFact[]
}

export interface Goal {
  code: string
  title: string
  body: string
}

export interface PillarItem {
  number: string
  name: string
  tagline: string
  description: string
  goals: Goal[]
  targets: string[]
  deliverables: string[]
  sdgs: string[]
}

export interface PillarsCopy {
  label: string
  title: string
  intro: string
  goalsLabel: string
  targetsLabel: string
  deliverablesLabel: string
  sdgLabel: string
  open: string
  close: string
  items: PillarItem[]
}

export interface ProgramItem {
  id: string
  title: string
  pillar: 1 | 2 | 3 | 4
  status: ProgramStatus
  region: string
  budget: string
  summary: string
  objective: string
  activities: string[]
  outcomes: string[]
  partners: string
  timeline: string
  targets: string
  sdgs: string[]
  image: string
  alt: string
}

export interface ProgramsCopy {
  label: string
  title: string
  intro: string
  filterPillar: string
  filterStatus: string
  all: string
  statuses: Record<ProgramStatus, string>
  resultLabel: string
  empty: string
  emptyHint: string
  reset: string
  regionLabel: string
  budgetLabel: string
  pillarLabel: string
  statusLabel: string
  details: string
  drawer: {
    objective: string
    activities: string
    outcomes: string
    partners: string
    timeline: string
    targets: string
    funding: string
    discuss: string
    close: string
  }
  items: ProgramItem[]
}

export interface RegionItem {
  id: string
  name: string
  role: string
  note: string
  priorities: string[]
}

export interface MapCopy {
  label: string
  title: string
  intro: string
  hq: string
  hqLabel: string
  reachLabel: string
  nodesLabel: string
  prioritiesLabel: string
  hint: string
  nationwide: string
  stats: Stat[]
  items: RegionItem[]
}

export interface Track {
  id: string
  title: string
  body: string
  meta: string
}

export interface GrantsCopy {
  label: string
  title: string
  intro: string
  readiness: {
    title: string
    sub: string
    items: { title: string; body: string }[]
  }
  tracksTitle: string
  tracksSub: string
  tracks: Track[]
  simulator: {
    label: string
    title: string
    sub: string
    pillarLabel: string
    trackLabel: string
    budgetLabel: string
    outputTitle: string
    reach: string
    reachUnit: string
    duration: string
    months: string
    cofinancing: string
    reporting: string
    reportingValue: string
    deliverables: string
    sdgs: string
    apply: string
    disclaimer: string
    reset: string
    durationByTrack: Record<string, number>
    cofinancingByTrack: Record<string, string>
    reachByPillar: Record<string, number>
  }
  form: {
    title: string
    sub: string
    name: string
    namePh: string
    org: string
    orgPh: string
    email: string
    emailPh: string
    country: string
    countryPh: string
    track: string
    pillar: string
    budget: string
    message: string
    messagePh: string
    consent: string
    note: string
    submit: string
    sending: string
    successTitle: string
    successBody: string
    successCta: string
    mailto: string
    required: string
    emailInvalid: string
  }
  downloads: {
    title: string
    sub: string
    items: { title: string; meta: string; href: string }[]
    note: string
  }
}

export interface TransparencyCopy {
  label: string
  title: string
  intro: string
  tableTitle: string
  tableSub: string
  rows: { k: string; v: string }[]
  sdgTitle: string
  sdgSub: string
  sdgs: { code: string; label: string }[]
  legalTitle: string
  legalBody: string
  oversightTitle: string
  oversightBody: string
  verified: string
  docsCta: string
}

export interface UpdatesCopy {
  label: string
  title: string
  intro: string
  followTitle: string
  followBody: string
  followCta: string
  readMore: string
  items: { date: string; tag: string; title: string; excerpt: string; href: string }[]
}

export interface FooterCopy {
  about: string
  columns: { title: string; links: { label: string; href: string }[] }[]
  newsletter: {
    title: string
    body: string
    placeholder: string
    cta: string
    success: string
    privacy: string
  }
  legal: {
    title: string
    reg: string
    body: string
    imprint: string
  }
  contact: {
    title: string
    address: string[]
    email: string
    phone: string
  }
  socialTitle: string
  rights: string
  langLabel: string
  backTop: string
}

export interface Copy {
  nav: NavCopy
  hero: HeroCopy
  advantages: AdvantagesCopy
  mandate: MandateCopy
  pillars: PillarsCopy
  programs: ProgramsCopy
  map: MapCopy
  grants: GrantsCopy
  transparency: TransparencyCopy
  updates: UpdatesCopy
  footer: FooterCopy
}
