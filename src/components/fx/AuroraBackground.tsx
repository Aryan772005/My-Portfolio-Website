import { seeded } from '@/lib/utils'


export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {}
      <div
        className="absolute -top-1/3 -left-1/4 h-[85vh] w-[85vw] animate-drift rounded-full opacity-60 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgb(var(--accent-rgb) / 0.30), transparent 62%)',
        }}
      />
      <div
        className="absolute top-1/4 -right-1/4 h-[75vh] w-[75vw] animate-drift rounded-full opacity-50 blur-[130px]"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(circle at 60% 40%, rgb(var(--accent2-rgb) / 0.26), transparent 64%)',
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[65vh] w-[65vw] animate-drift rounded-full opacity-45 blur-[140px]"
        style={{
          animationDelay: '-17s',
          background:
            'radial-gradient(circle at 50% 60%, rgb(var(--accent3-rgb) / 0.20), transparent 66%)',
        }}
      />

      {}
      <div className="grid-bg grid-bg-fade absolute inset-0 opacity-70" />

      {}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 50%, transparent 30%, rgb(5 5 5 / 0.55) 78%, rgb(5 5 5 / 0.9) 100%)',
        }}
      />

      {}
      <div className="noise absolute inset-0" />
    </div>
  )
}

type OrbProps = { count?: number; className?: string }


export function FloatingOrbs({ count = 7, className = '' }: OrbProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const size = 6 + seeded(i + 1) * 16
        const left = seeded(i + 11) * 100
        const top = seeded(i + 29) * 100
        const delay = seeded(i + 47) * -14
        const duration = 8 + seeded(i + 71) * 9
        const tone = i % 3

        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              top: `${top}%`,
              animation: `float ${duration}s ease-in-out ${delay}s infinite, glow-pulse ${duration * 0.7}s ease-in-out ${delay}s infinite`,
              background:
                tone === 0
                  ? 'rgb(var(--accent-rgb) / 0.65)'
                  : tone === 1
                    ? 'rgb(var(--accent3-rgb) / 0.6)'
                    : 'rgb(var(--accent2-rgb) / 0.55)',
              boxShadow: `0 0 ${size * 2.6}px ${size / 2.5}px ${
                tone === 0
                  ? 'rgb(var(--accent-rgb) / 0.35)'
                  : tone === 1
                    ? 'rgb(var(--accent3-rgb) / 0.32)'
                    : 'rgb(var(--accent2-rgb) / 0.3)'
              }`,
            }}
          />
        )
      })}
    </div>
  )
}


export function GlowBlob({
  className = '',
  tone = 1,
  size = '38rem',
}: {
  className?: string
  tone?: 1 | 2 | 3
  size?: string
}) {
  const color =
    tone === 1 ? 'var(--accent-rgb)' : tone === 2 ? 'var(--accent2-rgb)' : 'var(--accent3-rgb)'
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-[110px] ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, rgb(${color} / 0.22), transparent 68%)`,
      }}
    />
  )
}
