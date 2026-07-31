import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { NeuralField } from '@/components/fx/NeuralField'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

const BOOT_LINES = [
  'initialising neural core',
  'loading model weights',
  'calibrating vision pipeline',
  'compiling shaders',
  'ready',
]

const NAME_LETTERS = profile.name.split('')


export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [bootLine, setBootLine] = useState(0)
  const [exiting, setExiting] = useState(false)
  const reduced = usePrefersReducedMotion()
  const completed = useRef(false)

  useEffect(() => {
    if (reduced) {
      setProgress(100)
      const t = window.setTimeout(() => {
        setExiting(true)
        window.setTimeout(onComplete, 350)
      }, 450)
      return () => window.clearTimeout(t)
    }

    let assetsReady = document.readyState === 'complete'
    const onLoad = () => (assetsReady = true)
    window.addEventListener('load', onLoad)

    const start = performance.now()
    const MIN_DURATION = 1050
    let frame = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / MIN_DURATION, 1)
      const eased = 1 - Math.pow(1 - t, 2.2)
      const ceiling = assetsReady ? 100 : 92
      const next = Math.min(eased * 100, ceiling)

      setProgress(next)
      setBootLine(Math.min(BOOT_LINES.length - 1, Math.floor((next / 100) * BOOT_LINES.length)))

      if (next >= 99.6 && !completed.current) {
        completed.current = true
        setProgress(100)
        window.setTimeout(() => setExiting(true), 420)
        window.setTimeout(onComplete, 1120)
        return
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('load', onLoad)
    }
  }, [onComplete, reduced])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[500] flex flex-col items-center justify-center overflow-hidden bg-ink"
          exit={{ opacity: 0, filter: 'blur(18px)', scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {}
          <NeuralField density={54} linkDistance={165} interactive={false} opacity={0.85} />
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgb(var(--accent-rgb) / 0.24), rgb(var(--accent3-rgb) / 0.08) 45%, transparent 70%)',
            }}
          />
          <div className="grid-bg grid-bg-fade pointer-events-none absolute inset-0 opacity-40" />

          {}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgb(var(--accent3-rgb) / 0.09) 45%, rgb(var(--accent3-rgb) / 0.16) 50%, transparent)',
            }}
          />

          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6">
            {}
            <motion.div
              initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative mb-10 grid h-24 w-24 place-items-center"
            >
              <span
                className="absolute inset-0 animate-spin-slow rounded-full border border-transparent"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent, rgb(var(--accent3-rgb)), rgb(var(--accent-rgb)), transparent 75%)',
                  WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
                }}
              />
              <span
                className="absolute inset-3 animate-spin-slower rounded-full border border-dashed"
                style={{ borderColor: 'rgb(var(--accent-rgb) / 0.35)', animationDirection: 'reverse' }}
              />
              <span className="font-display text-2xl font-extrabold grad-text-static">{profile.initials}</span>
            </motion.div>

            {}
            <h1 className="mb-3 text-center font-display text-[1.6rem] font-extrabold tracking-[0.18em] uppercase sm:text-4xl sm:tracking-[0.24em]">
              {NAME_LETTERS.map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: 26, rotateX: -80, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.7,
                    delay: 0.35 + i * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {char === ' ' ? ' ' : char}
                </motion.span>
              ))}
            </h1>

            {}
            <motion.p
              key={bootLine}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-9 h-5 font-mono text-[0.7rem] tracking-[0.22em] text-smoke/70 uppercase"
            >
              <span style={{ color: 'rgb(var(--accent3-rgb))' }}>›</span> {BOOT_LINES[bootLine]}
              <span className="animate-blink">_</span>
            </motion.p>

            {}
            <div className="relative w-full max-w-md">
              <div className="neu-inset h-[3px] w-full overflow-hidden rounded-full">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background:
                      'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent2-rgb)), rgb(var(--accent3-rgb)))',
                    boxShadow: '0 0 18px 1px rgb(var(--accent3-rgb) / 0.85)',
                  }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[0.68rem] tracking-[0.2em] text-smoke/55 uppercase">
                <span>loading experience</span>
                <span className="tabular-nums text-white">
                  {String(Math.round(progress)).padStart(3, '0')}
                  <span className="text-smoke/50">%</span>
                </span>
              </div>
            </div>

            {}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center font-mono text-[0.6rem] tracking-[0.24em] text-smoke/40 uppercase"
            >
              {['AI Engineer', 'Machine Learning', 'Data Science', 'Computer Vision'].map((role, i) => (
                <span key={role} className="flex items-center gap-3">
                  {i > 0 && <span className="text-smoke/20">/</span>}
                  {role}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
