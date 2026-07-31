import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Tilt from 'react-parallax-tilt'
import { Code2, LayoutGrid, Server, BrainCircuit, Wrench, ShieldCheck, Palette, Eye } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlowBlob } from '@/components/fx/AuroraBackground'
import { skillCategories, allSkills, type Skill } from '@/data/skills'
import { usePrefersReducedMotion, useHasPointer } from '@/hooks/useMediaQuery'
import { useScrollVelocity } from '@/hooks/useScrollFx'
import { cn } from '@/lib/utils'

const categoryIcons = {
  code: Code2,
  layout: LayoutGrid,
  server: Server,
  brain: BrainCircuit,
  wrench: Wrench,
  shield: ShieldCheck,
  palette: Palette,
  eye: Eye,
} as const


function SkillRow({ skill, delay }: { skill: Skill; delay: number }) {
  return (
    <li className="group/skill">
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-display text-[0.88rem] font-semibold text-fog transition-colors group-hover/skill:text-white">
          {skill.logo && (
            <img
              src={skill.logo}
              alt=""
              aria-hidden
              width={18}
              height={18}
              loading="lazy"
              className="shrink-0 opacity-75 drop-shadow-[0_0_4px_rgba(255,255,255,0.15)] transition-all duration-300 group-hover/skill:opacity-100 group-hover/skill:drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
            />
          )}
          {skill.name}
        </span>
        <span className="font-mono text-[0.62rem] tabular-nums text-smoke/50 transition-colors group-hover/skill:text-[rgb(var(--accent3-rgb))]">
          {skill.level}%
        </span>
      </div>

      <div className="neu-inset relative h-[5px] w-full overflow-hidden rounded-full">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.25, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent2-rgb)) 55%, rgb(var(--accent3-rgb)))',
            boxShadow: '0 0 12px 0 rgb(var(--accent-rgb) / 0.75)',
          }}
        >
          {}
          <span
            aria-hidden
            className="absolute inset-0 animate-shimmer rounded-full opacity-70"
            style={{
              background: 'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.55), transparent)',
              backgroundSize: '200% 100%',
            }}
          />
          {}
          <span
            aria-hidden
            className="absolute top-1/2 right-0 h-[9px] w-[9px] -translate-y-1/2 translate-x-1/3 rounded-full"
            style={{
              background: 'rgb(var(--accent3-rgb))',
              boxShadow: '0 0 10px 2px rgb(var(--accent-rgb) / 0.9)',
            }}
          />
        </motion.div>
      </div>

      {skill.note && (
        <p className="mt-1 max-h-0 overflow-hidden font-mono text-[0.6rem] text-smoke/45 opacity-0 transition-all duration-500 group-hover/skill:max-h-6 group-hover/skill:opacity-100">
          {skill.note}
        </p>
      )}
    </li>
  )
}

export function Skills() {
  const [activeId, setActiveId] = useState<string>('all')
  const reduced = usePrefersReducedMotion()
  const hasPointer = useHasPointer()
  const tiltEnabled = hasPointer && !reduced
  const { skewY } = useScrollVelocity()

  const visible = activeId === 'all' ? skillCategories : skillCategories.filter((c) => c.id === activeId)

  return (
    <section id="skills" className="section">
      <GlowBlob className="top-1/4 -right-40 opacity-60" tone={2} />

      <SectionHeading
        eyebrow="Skills"
        index="02"
        title={
          <>
            The <span className="grad-text">toolkit</span>
          </>
        }
        description="Technologies I use daily, grouped by where they sit in the stack. Levels reflect how comfortably I work in each without reaching for documentation."
      />

      {}
      <div className="no-scrollbar mb-8 -mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {[{ id: 'all', title: 'All' }, ...skillCategories].map((cat, i) => {
          const isActive = activeId === cat.id
          return (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              aria-pressed={isActive}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              className={cn(
                'relative shrink-0 rounded-full px-4 py-2 font-display text-[0.8rem] font-semibold transition-colors duration-300',
                isActive ? 'text-white' : 'text-smoke hover:text-white',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-filter-pill"
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{
                    background: 'rgb(var(--accent-rgb) / 0.16)',
                    border: '1px solid rgb(var(--accent-rgb) / 0.4)',
                    boxShadow: '0 0 26px -8px rgb(var(--accent-rgb) / 0.9)',
                  }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              {!isActive && <span className="absolute inset-0 -z-10 rounded-full border border-white/8" />}
              {cat.title}
            </motion.button>
          )
        })}
      </div>

      {}
      <motion.div layout className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((category, index) => {
            const Icon = categoryIcons[category.icon]

            const card = (
              <GlassCard className="flex h-full flex-col p-6">
                <div className="mb-5 flex items-start gap-3.5">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                    style={{
                      background:
                        'linear-gradient(135deg, rgb(var(--accent-rgb) / 0.22), rgb(var(--accent3-rgb) / 0.08))',
                      border: '1px solid rgb(var(--accent-rgb) / 0.3)',
                      boxShadow: '0 0 26px -10px rgb(var(--accent-rgb) / 0.9)',
                    }}
                  >
                    <Icon size={19} style={{ color: 'rgb(var(--accent3-rgb))' }} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-white">{category.title}</h3>
                    <p className="mt-0.5 text-[0.78rem] leading-snug text-smoke/70">{category.blurb}</p>
                  </div>
                </div>

                <ul className="flex flex-col gap-4">
                  {category.skills.map((skill, i) => (
                    <SkillRow key={skill.name} skill={skill} delay={0.1 + i * 0.09} />
                  ))}
                </ul>

                <p className="mt-auto pt-5 font-mono text-[0.6rem] tracking-[0.16em] text-smoke/35 uppercase">
                  {category.skills.length} technologies
                </p>
              </GlassCard>
            )

            return (
              <motion.div
                key={category.id}
                layout
                
                
                
                initial={{ opacity: 0, y: 46, rotateX: -26, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                exit={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
                transition={{ duration: 0.85, delay: index * 0.11, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 1100 }}
                className="group"
              >
                {tiltEnabled ? (
                  <Tilt
                    tiltMaxAngleX={7}
                    tiltMaxAngleY={7}
                    perspective={1200}
                    scale={1.015}
                    transitionSpeed={1600}
                    glareEnable
                    glareMaxOpacity={0.1}
                    glareColor="#ffffff"
                    glarePosition="all"
                    glareBorderRadius="16px"
                    className="h-full"
                  >
                    {card}
                  </Tilt>
                ) : (
                  card
                )}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {}
      <motion.div
        className="marquee relative mt-14 overflow-hidden"
        style={reduced ? undefined : { skewY }}
      >
        <div className="marquee-track gap-3" style={{ '--marquee-duration': '46s' } as React.CSSProperties}>
          {}
          {[...allSkills, ...allSkills].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 rounded-full border border-white/8 px-4 py-2 font-mono text-[0.7rem] whitespace-nowrap text-smoke/60 transition-colors duration-300 hover:border-[rgb(var(--accent-rgb)/0.45)] hover:text-white"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
