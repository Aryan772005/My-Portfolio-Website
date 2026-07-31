import { useRef } from 'react'
import {
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion'
import { usePrefersReducedMotion } from './useMediaQuery'


export function useScrubProgress<T extends HTMLElement>(
  offset: ['start end' | 'start center' | 'start start', 'end start' | 'center end' | 'end end'] = [
    'start center',
    'end end',
  ],
) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const smooth = useSpring(scrollYProgress, { stiffness: 210, damping: 34, restDelta: 0.001 })
  return { ref, progress: reduced ? scrollYProgress : smooth, reduced }
}


export function useScrollVelocity() {
  const reduced = usePrefersReducedMotion()
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { stiffness: 380, damping: 48, restDelta: 1 })

  const skewY = useTransform(smooth, [-2600, 0, 2600], [-4.5, 0, 4.5], { clamp: true })
  const boost = useTransform(smooth, (v) => 1 + Math.min(Math.abs(v) / 2200, 2.6))

  return { skewY, boost, reduced } as {
    skewY: MotionValue<number>
    boost: MotionValue<number>
    reduced: boolean
  }
}
