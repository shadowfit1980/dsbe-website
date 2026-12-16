import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

/* ------------------------------------------------------------------ */
/* Scroll progress                                                     */
/* ------------------------------------------------------------------ */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-terracotta rtl:origin-right"
      style={{ scaleX }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Reveal                                                              */
/* ------------------------------------------------------------------ */

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}

export function Reveal({ children, delay = 0, y = 26, className, once = true }: RevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px 0px -70px 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Magnetic wrapper                                                    */
/* ------------------------------------------------------------------ */

export function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 260, damping: 22, mass: 0.35 })

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }

  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="inline-flex"
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

interface CtaProps {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'terracotta' | 'ghost'
  className?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
  external?: boolean
}

const ctaBase =
  'group inline-flex min-h-[48px] items-center justify-center gap-3 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300'

const ctaVariants = {
  solid: 'bg-alabaster text-ink hover:bg-terracotta hover:text-alabaster',
  outline: 'border border-white/25 text-alabaster hover:border-alabaster hover:bg-alabaster hover:text-ink',
  terracotta: 'bg-terracotta text-alabaster hover:bg-forest hover:text-alabaster',
  ghost: 'border border-black/20 text-ink hover:bg-ink hover:text-alabaster',
}

export function Cta({ href, children, variant = 'solid', className = '', onClick, external }: CtaProps) {
  return (
    <Magnetic strength={0.14}>
      <a
        href={href}
        onClick={onClick}
        className={`${ctaBase} ${ctaVariants[variant]} ${className}`}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        <span>{children}</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-500 ease-silk group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </a>
    </Magnetic>
  )
}

/* ------------------------------------------------------------------ */
/* Section header                                                      */
/* ------------------------------------------------------------------ */

interface SectionHeadProps {
  label: string
  index?: string
  title: ReactNode
  intro?: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHead({ label, index, title, intro, tone = 'light', className = '' }: SectionHeadProps) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      <Reveal>
        <div className={`section-rule relative flex items-center justify-between gap-6 border-t pt-4 ${dark ? 'border-white/20' : 'border-black/20'}`}>
          <span className={`eyebrow inline-flex items-center gap-2.5 ${dark ? 'text-sage/85' : 'text-forest'}`}>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            {label}
          </span>
          {index && (
            <span dir="ltr" className={`eyebrow ${dark ? 'text-white/55' : 'text-black/65'}`}>
              {index}
            </span>
          )}
        </div>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
        <Reveal delay={0.05} className="lg:col-span-8">
          <h2 className={`display-lg max-w-[20ch] ${dark ? 'text-alabaster' : 'text-ink'}`}>{title}</h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.12} className="lg:col-span-4 lg:pt-2">
            <p className={`max-w-[46ch] text-[15px] leading-relaxed ${dark ? 'text-sage/82' : 'text-ink/72'}`}>{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */

export function Marquee({ items, tone = 'light' }: { items: string[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  const row = [...items, ...items]
  return (
    <div
      className={`marquee relative overflow-hidden border-y ${dark ? 'border-white/15 bg-obsidian text-sage/85' : 'border-black/15 bg-alabaster text-forest'}`}
    >
      <div className="marquee-track py-4">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 whitespace-nowrap px-6 font-mono text-[10px] uppercase tracking-[0.2em]"
          >
            {item}
            <span aria-hidden="true" className="text-terracotta">
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Stat                                                                */
/* ------------------------------------------------------------------ */

export function Stat({
  value,
  label,
  tone = 'dark',
}: {
  value: string
  label: string
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  const numberRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(numberRef, { once: true, amount: 0.8 })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView) return
    if (reduce || !/^\d+$/.test(value)) {
      if (numberRef.current) numberRef.current.textContent = value
      return
    }
    const controls = animate(0, Number(value), {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (numberRef.current) numberRef.current.textContent = String(Math.round(latest)).padStart(value.length, '0')
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value])
  return (
    <div className={`flex flex-col gap-2 border-t pt-4 ${dark ? 'border-white/20' : 'border-black/20'}`}>
      <span className="sr-only">{value}</span>
      <span ref={numberRef} aria-hidden="true" className={`font-display text-3xl leading-none tracking-tightest sm:text-4xl ${dark ? 'text-alabaster' : 'text-ink'}`}>
        {value}
      </span>
      <span className={`font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] sm:text-[10px] ${dark ? 'text-sage/72' : 'text-ink/72'}`}>
        {label}
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Drawer                                                              */
/* ------------------------------------------------------------------ */

interface DrawerProps {
  open: boolean
  onClose: () => void
  titleId: string
  children: ReactNode
  closeLabel: string
}

export function Drawer({ open, onClose, titleId, children, closeLabel }: DrawerProps) {
  const { isRtl } = useLanguage()
  const reduce = useReducedMotion()
  const [entered, setEntered] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  if (open && !entered) setEntered(true)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    if (open) {
      restoreRef.current = document.activeElement as HTMLElement
      panel.removeAttribute('inert')
      panel.scrollTop = 0
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      const timer = window.setTimeout(() => {
        const closeBtn = panel.querySelector<HTMLElement>('[data-drawer-close]')
        closeBtn?.focus()
      }, 80)
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          onClose()
        }
        if (e.key === 'Tab') {
          const focusable = panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
          )
          if (!focusable.length) return
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault()
            last.focus()
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault()
            first.focus()
          }
        }
      }
      window.addEventListener('keydown', onKey)
      return () => {
        window.clearTimeout(timer)
        window.removeEventListener('keydown', onKey)
        document.body.style.overflow = previousOverflow
      }
    }
    panel.setAttribute('inert', '')
    restoreRef.current?.focus?.()
  }, [open, onClose])

  return (
    <motion.div
      className={`fixed inset-0 z-[80] ${entered ? '' : 'pointer-events-none'}`}
      initial={false}
      animate={open ? 'open' : 'closed'}
      variants={{ open: { pointerEvents: 'auto' }, closed: { pointerEvents: 'none' } }}
      aria-hidden={!open}
    >
      <motion.button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        className="absolute inset-0 h-full w-full cursor-default bg-obsidian/70 backdrop-blur-[2px]"
        variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
        initial={false}
        transition={{ duration: reduce ? 0 : 0.35 }}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 end-0 flex w-full max-w-[720px] flex-col overflow-y-auto bg-alabaster shadow-2xl"
        variants={{ open: { x: 0 }, closed: { x: isRtl ? '-104%' : '104%' } }}
        initial={false}
        transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Scroll-linked image frame                                           */
/* ------------------------------------------------------------------ */

export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  amount = 60,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  amount?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount])
  const smooth = useSpring(y, { stiffness: 90, damping: 26, restDelta: 0.001 })

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={reduce ? undefined : { y: smooth, scale: 1.12 }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Decorative hairline grid                                            */
/* ------------------------------------------------------------------ */

export function GridLines({ tone = 'dark', count = 5 }: { tone?: 'light' | 'dark'; count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`absolute inset-y-0 w-px ${tone === 'dark' ? 'bg-white/[0.055]' : 'bg-black/[0.045]'}`}
          style={{ left: `${((i + 1) / (count + 1)) * 100}%` }}
        />
      ))}
    </div>
  )
}
