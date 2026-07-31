import { type ReactNode, Children } from 'react'
import { motion, type Transition, type TargetAndTransition } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

const EASE_OUT = [0.16, 1, 0.3, 1] as const
const EASE_BACK = [0.34, 1.56, 0.64, 1] as const

export type RevealVariant =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'scale'
  | 'blur'
  
  | 'flip'
  
  | 'curtain'

const HIDDEN: Record<RevealVariant, TargetAndTransition> = {
  up: { opacity: 0, y: 38 },
  down: { opacity: 0, y: -38 },
  left: { opacity: 0, x: -46 },
  right: { opacity: 0, x: 46 },
  scale: { opacity: 0, scale: 0.9 },
  blur: { opacity: 0, y: 26, filter: 'blur(10px)' },
  flip: { opacity: 0, y: 44, rotateX: -32, transformPerspective: 1000 },
  curtain: { opacity: 0, y: 22, clipPath: 'inset(0 0 100% 0)' },
}

const SHOWN: Record<RevealVariant, TargetAndTransition> = {
  up: { opacity: 1, y: 0 },
  down: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
  blur: { opacity: 1, y: 0, filter: 'blur(0px)' },
  flip: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 },
  curtain: { opacity: 1, y: 0, clipPath: 'inset(0 0 -2% 0)' },
}

type RevealProps = {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  duration?: number
  className?: string
  
  margin?: string
  
  repeat?: boolean
  as?: 'div' | 'section' | 'article' | 'li' | 'span' | 'p'
}


export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.85,
  className,
  margin = '-70px',
  repeat = false,
  as = 'div',
}: RevealProps) {
  const reduced = usePrefersReducedMotion()
  const Tag = motion[as]

  if (reduced) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }

  return (
    <Tag
      className={className}
      initial={HIDDEN[variant]}
      whileInView={SHOWN[variant]}
      viewport={{ once: !repeat, margin }}
      transition={{ duration, delay, ease: variant === 'flip' ? EASE_BACK : EASE_OUT }}
    >
      {children}
    </Tag>
  )
}


export function revealProps(
  variant: RevealVariant = 'up',
  delay = 0,
  { duration = 0.8, margin = '-70px' }: { duration?: number; margin?: string } = {},
) {
  return {
    initial: HIDDEN[variant],
    whileInView: SHOWN[variant],
    viewport: { once: true, margin },
    transition: { duration, delay, ease: variant === 'flip' ? EASE_BACK : EASE_OUT } as Transition,
  }
}


export function MaskWords({
  children,
  className,
  delay = 0,
  stagger = 0.07,
}: {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: number
}) {
  const reduced = usePrefersReducedMotion()

  const units: ReactNode[] = []
  Children.forEach(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      String(child)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => units.push(word))
    } else if (child !== null && child !== undefined && typeof child !== 'boolean') {
      units.push(child)
    }
  })

  if (reduced || units.length === 0) return <span className={className}>{children}</span>

  return (
    <span className={className}>
      {units.map((unit, i) => (
        <span
          key={i}
          className="inline-flex overflow-hidden pb-[0.12em] align-bottom"
          style={{ marginRight: '0.26em' }}
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.95, delay: delay + i * stagger, ease: EASE_OUT }}
          >
            {unit}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
