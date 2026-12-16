import { motion, useReducedMotion } from 'framer-motion'

const draw = (reduce: boolean, delay = 0) => ({
  initial: reduce ? undefined : { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
})

const fade = (reduce: boolean, delay = 0) => ({
  initial: reduce ? undefined : { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 1, delay },
})

export function PillarDiagram({ pillar, className = '' }: { pillar: number; className?: string }) {
  const reduce = !!useReducedMotion()
  const common = 'h-full w-full'

  if (pillar === 1) {
    return (
      <svg viewBox="0 0 320 320" className={`${common} ${className}`} fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1" opacity="0.25">
          {[60, 110, 160, 210, 260].map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="280" />
          ))}
          {[60, 110, 160, 210, 260].map((y) => (
            <line key={y} x1="40" y1={y} x2="280" y2={y} />
          ))}
        </g>
        <g stroke="currentColor" strokeWidth="1.4">
          {[
            [64, 208, 44, 52],
            [120, 176, 44, 84],
            [176, 136, 44, 124],
            [232, 88, 44, 172],
          ].map(([x, y, w, h], i) => (
            <motion.rect
              key={x}
              x={x}
              y={y}
              width={w}
              height={h}
              initial={reduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </g>
        <motion.path d="M60 236 L280 60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" {...draw(reduce, 0.5)} />
        <motion.circle cx="280" cy="60" r="5" fill="currentColor" {...fade(reduce, 1.2)} />
        <motion.circle cx="60" cy="236" r="3.5" fill="currentColor" {...fade(reduce, 0.8)} />
        <motion.path
          d="M44 280 H292"
          stroke="currentColor"
          strokeWidth="1.4"
          {...draw(reduce, 0.2)}
        />
        <motion.path
          d="M54 268c0-7 6-12 12-12s12 5 12 12"
          stroke="currentColor"
          strokeWidth="1.2"
          {...draw(reduce, 1)}
        />
        <motion.path d="M262 268c0-7 6-12 12-12s12 5 12 12" stroke="currentColor" strokeWidth="1.2" {...draw(reduce, 1.1)} />
      </svg>
    )
  }

  if (pillar === 2) {
    return (
      <svg viewBox="0 0 320 320" className={`${common} ${className}`} fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.2">
          <motion.path d="M60 200 L160 148 L260 200 L160 252 Z" {...draw(reduce, 0.1)} />
          <motion.path d="M60 200 L60 156 L160 104 L160 148" {...draw(reduce, 0.2)} />
          <motion.path d="M160 148 L160 104 L260 156 L260 200" {...draw(reduce, 0.3)} />
          <motion.path d="M110 226 L110 182 L210 130 L210 174" {...draw(reduce, 0.45)} opacity="0.5" />
        </g>
        <g stroke="currentColor" strokeWidth="1">
          <motion.line x1="160" y1="104" x2="160" y2="60" {...draw(reduce, 0.6)} />
          <motion.line x1="160" y1="60" x2="224" y2="60" {...draw(reduce, 0.7)} />
          <motion.line x1="224" y1="60" x2="224" y2="94" {...draw(reduce, 0.8)} />
          <motion.rect x="216" y="94" width="16" height="10" {...draw(reduce, 0.9)} />
        </g>
        <g stroke="currentColor" strokeWidth="1" opacity="0.35">
          <motion.line x1="40" y1="278" x2="292" y2="278" {...draw(reduce, 0.5)} />
          <motion.line x1="40" y1="286" x2="240" y2="286" {...draw(reduce, 0.6)} />
        </g>
        <motion.circle cx="160" cy="200" r="2.5" fill="currentColor" {...fade(reduce, 1)} />
        <motion.circle cx="110" cy="178" r="2.5" fill="currentColor" {...fade(reduce, 1.1)} />
      </svg>
    )
  }

  if (pillar === 3) {
    return (
      <svg viewBox="0 0 320 320" className={`${common} ${className}`} fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.1">
          <motion.circle cx="160" cy="160" r="34" {...draw(reduce, 0)} />
          <motion.circle cx="160" cy="160" r="74" {...draw(reduce, 0.15)} opacity="0.7" />
          <motion.circle cx="160" cy="160" r="112" {...draw(reduce, 0.3)} opacity="0.4" strokeDasharray="2 6" />
        </g>
        <g stroke="currentColor" strokeWidth="1" opacity="0.6">
          <motion.path d="M160 126 V92" {...draw(reduce, 0.5)} />
          <motion.path d="M194 160 H228" {...draw(reduce, 0.55)} />
          <motion.path d="M160 194 V228" {...draw(reduce, 0.6)} />
          <motion.path d="M126 160 H92" {...draw(reduce, 0.65)} />
        </g>
        {[
          [160, 92],
          [228, 160],
          [160, 228],
          [92, 160],
          [208, 112],
          [208, 208],
          [112, 208],
          [112, 112],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={i < 4 ? 5 : 3.5}
            fill={i < 4 ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1"
            initial={reduce ? undefined : { scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <motion.circle cx="160" cy="160" r="7" fill="currentColor" {...fade(reduce, 0.9)} />
        <motion.path d="M150 166c3-10 17-10 20 0" stroke="currentColor" strokeWidth="1.2" {...draw(reduce, 1)} />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 320" className={`${common} ${className}`} fill="none" aria-hidden="true">
      <motion.circle cx="222" cy="96" r="34" stroke="currentColor" strokeWidth="1.4" {...draw(reduce, 0.1)} />
      <g stroke="currentColor" strokeWidth="1.1">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2
          return (
            <motion.line
              key={i}
              x1={222 + Math.cos(a) * 44}
              y1={96 + Math.sin(a) * 44}
              x2={222 + Math.cos(a) * 54}
              y2={96 + Math.sin(a) * 54}
              {...draw(reduce, 0.2 + i * 0.03)}
            />
          )
        })}
      </g>
      <motion.path
        d="M62 220c34-58 68-58 96-22 24 31 46 32 74-10"
        stroke="currentColor"
        strokeWidth="1.3"
        {...draw(reduce, 0.4)}
      />
      <motion.path
        d="M62 244c40-44 70-44 96-14 26 30 52 28 84-14"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
        {...draw(reduce, 0.55)}
      />
      <motion.path
        d="M62 268c46-30 76-30 100-6 24 24 52 20 84-12"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
        {...draw(reduce, 0.7)}
      />
      <motion.path
        d="M126 214c-26-8-42-34-34-62 28-6 58 10 66 38-8 12-18 20-32 24Z"
        stroke="currentColor"
        strokeWidth="1.3"
        {...draw(reduce, 0.6)}
      />
      <motion.path d="M92 152c16 18 26 36 30 60" stroke="currentColor" strokeWidth="1" opacity="0.6" {...draw(reduce, 0.8)} />
      <motion.path d="M150 96c22 0 38 16 38 38" stroke="currentColor" strokeWidth="1" opacity="0.5" {...draw(reduce, 0.9)} />
      <motion.circle cx="160" cy="70" r="2.5" fill="currentColor" {...fade(reduce, 1.1)} />
      <motion.circle cx="188" cy="134" r="2.5" fill="currentColor" {...fade(reduce, 1.15)} />
      <motion.path d="M40 286 H288" stroke="currentColor" strokeWidth="1" opacity="0.4" {...draw(reduce, 0.9)} />
    </svg>
  )
}
