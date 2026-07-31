import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { readAccentRgb } from '@/hooks/useAccent'

type Node = { x: number; y: number; vx: number; vy: number; r: number }

type Props = {
  
  density?: number
  
  linkDistance?: number
  className?: string
  interactive?: boolean
  opacity?: number
}


export function NeuralField({
  density = 62,
  linkDistance = 148,
  className = '',
  interactive = true,
  opacity = 1,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let nodes: Node[] = []
    let frame = 0
    let running = true
    const pointer = { x: -9999, y: -9999, active: false }
    let accent = readAccentRgb(1)
    let accent3 = readAccentRgb(3)

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const parent = canvas.parentElement
      width = parent?.clientWidth ?? window.innerWidth
      height = parent?.clientHeight ?? window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      
      const count = Math.round(density * Math.min(1.15, Math.max(0.35, (width * height) / (1440 * 900))))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.7,
      }))
    }

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)

      const [ar, ag, ab] = accent
      const [cr, cg, cb] = accent3

      
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1

        if (interactive && pointer.active) {
          const dx = pointer.x - n.x
          const dy = pointer.y - n.y
          const dist = Math.hypot(dx, dy)
          if (dist < 190 && dist > 1) {
            
            n.vx += (dx / dist) * 0.012
            n.vy += (dy / dist) * 0.012
            n.vx = Math.max(-0.85, Math.min(0.85, n.vx))
            n.vy = Math.max(-0.85, Math.min(0.85, n.vy))
          }
        }
      }

      
      ctx.lineWidth = 0.7
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist > linkDistance) continue
          const alpha = (1 - dist / linkDistance) * 0.34 * opacity
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${alpha})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      
      if (interactive && pointer.active) {
        for (const n of nodes) {
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y)
          if (dist > 200) continue
          ctx.strokeStyle = `rgba(${cr},${cg},${cb},${(1 - dist / 200) * 0.5 * opacity})`
          ctx.lineWidth = 0.9
          ctx.beginPath()
          ctx.moveTo(pointer.x, pointer.y)
          ctx.lineTo(n.x, n.y)
          ctx.stroke()
        }
      }

      
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.72 * opacity})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${ar},${ag},${ab},${0.075 * opacity})`
        ctx.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = pointer.x > 0 && pointer.x < width && pointer.y > 0 && pointer.y < height
    }
    const onPointerLeave = () => (pointer.active = false)

    
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true
          frame = requestAnimationFrame(draw)
        } else if (!entry.isIntersecting && running) {
          running = false
          cancelAnimationFrame(frame)
        }
      },
      { threshold: 0 },
    )

    
    const themeObserver = new MutationObserver(() => {
      accent = readAccentRgb(1)
      accent3 = readAccentRgb(3)
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })

    resize()
    if (reduced) {
      
      running = false
      const [ar, ag, ab] = accent
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${ar},${ag},${ab},0.5)`
        ctx.fill()
      }
    } else {
      frame = requestAnimationFrame(draw)
      io.observe(canvas)
      if (interactive) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        window.addEventListener('pointerleave', onPointerLeave)
      }
    }

    const onResize = () => resize()
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [density, linkDistance, interactive, opacity, reduced])

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`} />
}
