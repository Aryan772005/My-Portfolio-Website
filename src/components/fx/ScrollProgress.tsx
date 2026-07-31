import { motion, useScroll, useSpring } from 'framer-motion'


export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 right-0 left-0 z-[80] h-[2px] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent2-rgb)), rgb(var(--accent3-rgb)))',
        boxShadow: '0 0 14px 1px rgb(var(--accent3-rgb) / 0.75)',
      }}
    />
  )
}
