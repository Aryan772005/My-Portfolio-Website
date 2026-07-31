import { useEffect } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'


export function RippleLayer() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return

    const onClick = (e: PointerEvent) => {
      if (e.button !== 0) return

      const span = document.createElement('span')
      span.className = 'ripple-ink'
      const size = 220
      span.style.width = `${size}px`
      span.style.height = `${size}px`
      span.style.left = `${e.clientX}px`
      span.style.top = `${e.clientY}px`
      span.style.position = 'fixed'
      span.style.zIndex = '9998'

      document.body.appendChild(span)
      span.addEventListener('animationend', () => span.remove(), { once: true })
      
      window.setTimeout(() => span.remove(), 1200)
    }

    document.addEventListener('pointerdown', onClick)
    return () => document.removeEventListener('pointerdown', onClick)
  }, [reduced])

  return null
}
