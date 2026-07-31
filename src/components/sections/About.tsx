import { motion } from 'framer-motion'
import { Rocket, Layers, Award, GitBranch, Clock, Sparkles, Brain, Target } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlowBlob } from '@/components/fx/AuroraBackground'
import { stats } from '@/data/timeline'
import { profile } from '@/data/profile'
import { useCountUp } from '@/hooks/useCountUp'
import { useReveal } from '@/hooks/useReveal'

const statIcons = { rocket: Rocket, layers: Layers, award: Award, git: GitBranch, clock: Clock } as const

function StatCard({ stat, index }: { stat: (typeof stats)[number]; index: number }) {
  const Icon = statIcons[stat.icon as keyof typeof statIcons] ?? Rocket
  const { ref, value } = useCountUp(stat.value, 1700 + index * 120)

  return (
    <GlassCard className="p-5 text-center sm:p-6">
      <div
        className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl"
        style={{
          background: 'linear-gradient(135deg, rgb(var(--accent-rgb) / 0.2), rgb(var(--accent3-rgb) / 0.1))',
          border: '1px solid rgb(var(--accent-rgb) / 0.25)',
        }}
      >
        <Icon size={17} style={{ color: 'rgb(var(--accent3-rgb))' }} />
      </div>

      <p className="font-display text-3xl font-extrabold tabular-nums text-white sm:text-4xl">
        <span ref={ref}>{value}</span>
        <span className="grad-text-static">{stat.suffix}</span>
      </p>
      <p className="mt-1.5 font-mono text-[0.62rem] leading-tight tracking-[0.14em] text-smoke/70 uppercase">
        {stat.label}
      </p>
    </GlassCard>
  )
}

const STORY = [
  {
    icon: Sparkles,
    title: 'Where it started',
    body: 'A first Python script that automated something tedious. The gap between "computers are hard" and "computers do what I tell them" closed in an afternoon, and I have been chasing that feeling since.',
  },
  {
    icon: Brain,
    title: 'Where it went',
    body: 'Machine learning turned out to be the most interesting version of that idea — not telling the computer the rules, but giving it enough data to find them. I went deep on the fundamentals: the statistics, the linear algebra, the reasons models fail.',
  },
  {
    icon: Target,
    title: 'Where it is going',
    body: 'I build things that ship. A model in a notebook is a hypothesis; a model behind an interface people use is a product. I want to keep working at that intersection — rigorous underneath, effortless on the surface.',
  },
]

export function About() {
  const revealRef = useReveal<HTMLDivElement>({ selector: '.reveal', stagger: 0.12 })

  return (
    <section id="about" className="section">
      <GlowBlob className="-top-20 -left-32 opacity-70" tone={1} />
      <GlowBlob className="right-0 bottom-0 opacity-50" tone={3} size="30rem" />

      <SectionHeading
        eyebrow="About Me"
        index="01"
        title={
          <>
            Engineer first, <span className="grad-text">curious always</span>
          </>
        }
        description="I turn data into insight, secure systems against threats, and build the interfaces that make it all usable — from the data pipeline to the pixel."
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {}
        <div ref={revealRef} className="flex flex-col gap-5">
          {STORY.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="reveal group relative flex gap-5">
                {}
                <div className="relative flex shrink-0 flex-col items-center">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all duration-500 group-hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, rgb(var(--accent-rgb) / 0.18), rgb(var(--accent3-rgb) / 0.08))',
                      border: '1px solid rgb(var(--accent-rgb) / 0.28)',
                      boxShadow: '0 0 24px -10px rgb(var(--accent-rgb) / 0.8)',
                    }}
                  >
                    <Icon size={17} style={{ color: 'rgb(var(--accent3-rgb))' }} />
                  </span>
                  {i < STORY.length - 1 && (
                    <span
                      className="mt-2 w-px flex-1"
                      style={{
                        background:
                          'linear-gradient(180deg, rgb(var(--accent-rgb) / 0.45), rgb(var(--accent-rgb) / 0.03))',
                      }}
                    />
                  )}
                </div>

                <div className="pb-2">
                  <h3 className="mb-2 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-[0.93rem] leading-relaxed text-smoke">{item.body}</p>
                </div>
              </div>
            )
          })}

          {}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-2 flex flex-wrap gap-2"
          >
            {['Data Science', 'Python', 'Cybersecurity', 'Web Dev', 'Machine Learning', 'Canva'].map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {}
        <motion.div
          initial={{ opacity: 0, x: 34, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard className="h-full p-7 sm:p-8">
            <div className="flex items-center gap-4 border-b border-white/8 pb-6">
              <span
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-extrabold text-white"
                style={{
                  background: 'linear-gradient(135deg, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)))',
                  boxShadow: '0 0 30px -8px rgb(var(--accent-rgb) / 0.9)',
                }}
              >
                {profile.initials}
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">{profile.name}</p>
                <p className="font-mono text-[0.68rem] tracking-[0.14em] text-smoke/70 uppercase">
                  {profile.headline}
                </p>
              </div>
            </div>

            <dl className="mt-6 flex flex-col gap-4 text-[0.88rem]">
              {[
                ['Focus', 'Data Science · Cybersecurity · ML'],
                ['Stack', 'Python · React · Canva'],
                ['Location', profile.location],
                ['Status', profile.available ? 'Open to opportunities' : 'Not currently available'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4 border-b border-white/5 pb-3">
                  <dt className="font-mono text-[0.66rem] tracking-[0.16em] text-smoke/55 uppercase">{label}</dt>
                  <dd className="text-right font-medium text-fog">{value}</dd>
                </div>
              ))}
            </dl>

            <blockquote
              className="mt-6 rounded-2xl border-l-2 py-3 pr-3 pl-4 text-[0.88rem] leading-relaxed text-smoke italic"
              style={{ borderColor: 'rgb(var(--accent3-rgb))', background: 'rgb(var(--accent-rgb) / 0.05)' }}
            >
              “The best model is the one you actually understand well enough to defend.”
            </blockquote>
          </GlassCard>
        </motion.div>
      </div>

      {}
      <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={i === stats.length - 1 ? 'col-span-2 md:col-span-1' : ''}
          >
            <StatCard stat={stat} index={i} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
