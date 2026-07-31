import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion, useHasPointer } from './useMediaQuery'


export function useMagnetic<T extends HTMLElement>(strength = 0.35, radius = 90) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()
  const hasPointer = useHasPointer()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !hasPointer) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0
    let active = false

    const animate = () => {
      current.x += (target.x - current.x) * 0.16
      current.y += (target.y - current.y) * 0.16
      el.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`

      const settled = Math.abs(target.x - current.x) < 0.05 && Math.abs(target.y - current.y) < 0.05
      if (settled && !active) {
        el.style.transform = ''
        frame = 0
        return
      }
      frame = requestAnimationFrame(animate)
    }

    const start = () => {
      if (!frame) frame = requestAnimationFrame(animate)
    }

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      const reach = Math.max(rect.width, rect.height) / 2 + radius

      if (dist < reach) {
        active = true
        
        const falloff = 1 - dist / reach
        target.x = dx * strength * falloff
        target.y = dy * strength * falloff
        start()
      } else if (active) {
        active = false
        target.x = 0
        target.y = 0
        start()
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
      el.style.transform = ''
    }
  }, [strength, radius, reduced, hasPointer])

  return ref
}
