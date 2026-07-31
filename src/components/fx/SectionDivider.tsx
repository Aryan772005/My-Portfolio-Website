import { motion } from 'framer-motion'


export function SectionDivider({ label }: { label?: string }) {
  return (
    <div aria-hidden className="relative mx-auto flex w-full max-w-[84rem] items-center gap-4 px-5 sm:px-8">
      <motion.div
        className="divider-glow flex-1 origin-right"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.div
        className="relative flex items-center gap-3"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <span
          className="block h-1.5 w-1.5 rotate-45 animate-glow-pulse"
          style={{
            background: 'rgb(var(--accent3-rgb))',
            boxShadow: '0 0 14px 2px rgb(var(--accent3-rgb) / 0.7)',
          }}
        />
        {label && <span className="font-mono text-[0.62rem] tracking-[0.3em] text-smoke/60 uppercase">{label}</span>}
        <span
          className="block h-1.5 w-1.5 rotate-45 animate-glow-pulse"
          style={{
            animationDelay: '-1.2s',
            background: 'rgb(var(--accent-rgb))',
            boxShadow: '0 0 14px 2px rgb(var(--accent-rgb) / 0.7)',
          }}
        />
      </motion.div>

      <motion.div
        className="divider-glow flex-1 origin-left"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
