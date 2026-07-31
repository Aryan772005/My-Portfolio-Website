import { type ReactNode, useRef } from 'react'
import { cn } from '@/lib/utils'
import { useHasPointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

type Props = {
  children: ReactNode
  className?: string
  
  animatedBorder?: boolean
  
  reflect?: boolean
  
  spotlight?: boolean
  as?: 'div' | 'article' | 'li' | 'section'
  onClick?: () => void
}


export function GlassCard({
  children,
  className,
  animatedBorder = true,
  reflect = true,
  spotlight = true,
  as: Tag = 'div',
  onClick,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const hasPointer = useHasPointer()
  const reduced = usePrefersReducedMotion()

  const handleMove = (e: React.PointerEvent) => {
    if (!spotlight || !hasPointer || reduced) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spot', '1')
  }

  const handleLeave = () => {
    ref.current?.style.setProperty('--spot', '0')
  }

  return (
    <Tag
      ref={ref as never}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      className={cn(
        'glass-strong glow-hover relative rounded-2xl',
        animatedBorder && 'border-anim',
        reflect && 'glass-reflect',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {spotlight && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--spot,0)] transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--accent-rgb) / 0.13), transparent 62%)',
          }}
        />
      )}
      <div className="relative z-[1] h-full">{children}</div>
    </Tag>
  )
}
