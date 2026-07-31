import { useEffect, useRef } from 'react'
import { readAccentRgb } from '@/hooks/useAccent'

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFΣΔΩλπ<>{}[]'
export function MatrixRain({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const fontSize = 15
    let columns = 0
    let drops: number[] = []
    let frame = 0
    let last = 0
    const fps = 26 

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      columns = Math.ceil(window.innerWidth / fontSize)
      drops = Array.from({ length: columns }, () => Math.random() * -60)
    }

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      if (now - last < 1000 / fps) return
      last = now

      const [r, g, b] = readAccentRgb(3)

      ctx.fillStyle = 'rgba(5, 5, 5, 0.09)'
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`

      for (let i = 0; i < columns; i++) {
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        
        ctx.fillStyle = Math.random() > 0.975 ? 'rgba(255,255,255,0.95)' : `rgba(${r},${g},${b},0.75)`
        ctx.fillText(char, x, y)

        if (y > window.innerHeight && Math.random() > 0.972) drops[i] = 0
        drops[i] += 1
      }
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.22] mix-blend-screen"
    />
  )
}
