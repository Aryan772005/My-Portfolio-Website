import { motion } from 'framer-motion'
import { type ReactNode } from 'react'
import { MaskWords } from '@/components/fx/Reveal'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  index?: string
}


export function SectionHeading({ eyebrow, title, description, align = 'center', className, index }: Props) {
  const centered = align === 'center'

  return (
    <div
      className={cn(
        'relative mb-10 flex flex-col gap-3 sm:mb-14 sm:gap-4 md:mb-20',
        centered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3"
        >
          {}
          <motion.span
            className="h-px w-8 origin-right"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ background: 'linear-gradient(90deg, transparent, rgb(var(--accent3-rgb)))' }}
          />
          <span className="eyebrow">{eyebrow}</span>
          {index && <span className="font-mono text-[0.7rem] text-smoke/40">/ {index}</span>}
          <motion.span
            className="h-px w-8 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ background: 'linear-gradient(90deg, rgb(var(--accent3-rgb)), transparent)' }}
          />
        </motion.div>
      )}

      {}
      <h2 className="text-3xl leading-[1.05] sm:text-5xl md:text-6xl">
        <MaskWords
          delay={0.06}
          stagger={0.075}
          className={cn('flex flex-wrap items-end', centered ? 'justify-center' : 'justify-start')}
        >
          {title}
        </MaskWords>
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className={cn('max-w-2xl text-sm leading-relaxed text-smoke sm:text-base md:text-lg', centered && 'mx-auto')}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
