import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

type Node = { angle: number; latitude: number; size: number; speed: number }


export function SecurityField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    const canvas = canvasRef.current; const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const nodes: Node[] = Array.from({ length: 22 }, (_, index) => ({ angle: index / 22 * Math.PI * 2, latitude: ((index * 37) % 120 - 60) * Math.PI / 180, size: index % 5 === 0 ? 2.5 : 1.35, speed: .12 + index % 4 * .025 }))
    let width = 0, height = 0, frame = 0, previous = 0
    const resize = () => { const rect = canvas.getBoundingClientRect(), ratio = Math.min(devicePixelRatio, 2); width = rect.width; height = rect.height; canvas.width = width * ratio; canvas.height = height * ratio; context.setTransform(ratio, 0, 0, ratio, 0, 0) }
    const project = (angle: number, latitude: number, rotation: number, radius: number, x: number, y: number) => { const longitude = angle + rotation; return { x: x + Math.cos(latitude) * Math.cos(longitude) * radius, y: y + Math.sin(latitude) * radius, visible: Math.cos(latitude) * Math.sin(longitude) > -.22 } }
    const draw = (time: number) => {
      if (time - previous < 28 && !reduced) { frame = requestAnimationFrame(draw); return }; previous = time; context.clearRect(0, 0, width, height)
      const radius = Math.min(width * .25, height * .42, 310), cx = width * .72, cy = height * .48, rotation = time * .00018
      const halo = context.createRadialGradient(cx, cy, radius * .25, cx, cy, radius * 1.65); halo.addColorStop(0, 'rgba(184,48,54,.12)'); halo.addColorStop(1, 'rgba(184,48,54,0)'); context.fillStyle = halo; context.fillRect(cx - radius * 1.8, cy - radius * 1.8, radius * 3.6, radius * 3.6)
      context.strokeStyle = 'rgba(184,48,54,.29)'; context.lineWidth = 1
      for (let lat = -60; lat <= 60; lat += 20) { context.beginPath(); for (let step = 0; step <= 90; step++) { const point = project(step / 90 * Math.PI * 2, lat * Math.PI / 180, rotation, radius, cx, cy); step ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y) } context.stroke() }
      for (let lon = 0; lon < 360; lon += 30) { context.beginPath(); for (let step = -90; step <= 90; step++) { const point = project(lon * Math.PI / 180, step * Math.PI / 180, rotation, radius, cx, cy); step > -90 ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y) } context.stroke() }
      const points = nodes.map(node => ({ ...node, ...project(node.angle, node.latitude, rotation * node.speed * 6, radius, cx, cy) }))
      points.forEach((node, index) => { const next = points[(index + 5) % points.length]; if (!node.visible || !next.visible) return; context.beginPath(); context.moveTo(node.x, node.y); context.lineTo(next.x, next.y); context.strokeStyle = 'rgba(76,24,27,.16)'; context.stroke() })
      points.forEach(node => { if (!node.visible) return; context.beginPath(); context.arc(node.x, node.y, node.size, 0, Math.PI * 2); context.fillStyle = node.size > 2 ? '#fff7ed' : '#b83036'; context.fill() })
      context.beginPath(); context.arc(cx, cy, radius, 0, Math.PI * 2); context.strokeStyle = 'rgba(76,24,27,.35)'; context.stroke(); if (!reduced) frame = requestAnimationFrame(draw)
    }
    resize(); draw(0); addEventListener('resize', resize); return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize) }
  }, [reduced])
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 -z-[1] h-full w-full opacity-90" />
}
