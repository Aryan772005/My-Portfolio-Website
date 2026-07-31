import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion, useHasPointer } from '@/hooks/useMediaQuery'


export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const hasPointer = useHasPointer()

  useEffect(() => {
    if (reduced || !hasPointer) return
    const dot = dotRef.current
    const glow = glowRef.current
    const ring = ringRef.current
    if (!dot || !glow || !ring) return

    document.body.dataset.customCursor = 'on'

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const glowPos = { ...mouse }
    const ringPos = { ...mouse }
    let scale = 1
    let targetScale = 1
    let visible = false
    let frame = 0

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!visible) {
        visible = true
        glowPos.x = ringPos.x = mouse.x
        glowPos.y = ringPos.y = mouse.y
        dot.style.opacity = '1'
        glow.style.opacity = '1'
        ring.style.opacity = '1'
      }

      
      const el = e.target as HTMLElement | null
      const interactive = el?.closest('a, button, [role="button"], input, textarea, select, [data-cursor="grow"]')
      targetScale = interactive ? 2.6 : 1
      dot.dataset.state = interactive ? 'active' : 'idle'
    }

    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      glow.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const onDown = () => (targetScale = targetScale * 0.6)
    const onUp = () => (targetScale = targetScale / 0.6)

    const render = () => {
      
      glowPos.x += (mouse.x - glowPos.x) * 0.1
      glowPos.y += (mouse.y - glowPos.y) * 0.1
      ringPos.x += (mouse.x - ringPos.x) * 0.22
      ringPos.y += (mouse.y - ringPos.y) * 0.22
      scale += (targetScale - scale) * 0.15

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%,-50%)`
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%,-50%) scale(${scale.toFixed(3)})`
      glow.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0) translate(-50%,-50%)`

      frame = requestAnimationFrame(render)
    }

    frame = requestAnimationFrame(render)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
      delete document.body.dataset.customCursor
    }
  }, [reduced, hasPointer])

  if (reduced || !hasPointer) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-[26rem] w-[26rem] opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--accent-rgb) / 0.16) 0%, rgb(var(--accent3-rgb) / 0.07) 34%, transparent 66%)',
          filter: 'blur(22px)',
        }}
      />
      <div
        ref={ringRef}
        className="absolute top-0 left-0 h-9 w-9 rounded-full opacity-0 transition-opacity duration-300"
        style={{
          border: '1px solid rgb(var(--accent3-rgb) / 0.5)',
          boxShadow: '0 0 18px -4px rgb(var(--accent-rgb) / 0.6)',
        }}
      />
      <div
        ref={dotRef}
        data-state="idle"
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-white opacity-0 transition-[opacity,background-color] duration-300 data-[state=active]:bg-[rgb(var(--accent3-rgb))]"
        style={{ boxShadow: '0 0 12px 2px rgb(255 255 255 / 0.7)' }}
      />
    </div>
  )
}
