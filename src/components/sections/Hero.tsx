import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react'
import { profile, socials } from '@/data/profile'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { TypingText } from '@/components/ui/TypingText'
import { FloatingOrbs } from '@/components/fx/AuroraBackground'
import { SecurityField } from '@/components/fx/SecurityField'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { scrollToId } from '@/lib/utils'
import { GitHubLogo, LeetCodeLogo, LinkedInLogo } from '@/components/ui/BrandIcons'



const socialIcons = {
  github: GitHubLogo,
  linkedin: LinkedInLogo,
  code: LeetCodeLogo,
  mail: Mail,
} as const

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '32%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.93])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4 pt-20 pb-14 sm:pt-28 sm:pb-20"
    >
      <SecurityField />
      {}
      <FloatingOrbs count={9} />

      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--accent-rgb) / 0.16), rgb(var(--accent2-rgb) / 0.07) 42%, transparent 68%)',
        }}
      />

      {}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 mx-auto flex w-full max-w-[84rem] flex-col-reverse items-center gap-8 sm:gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
      >
        {}
        <div className="flex w-full flex-col items-center text-center lg:max-w-2xl lg:items-start lg:text-left">
          {}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="glass mb-5 inline-flex items-center gap-2.5 rounded-full px-3 py-1.5 sm:mb-7 sm:px-4 sm:py-2"
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ background: 'rgb(var(--accent3-rgb))' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ background: 'rgb(var(--accent3-rgb))' }}
              />
            </span>
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-fog uppercase">
              Available for opportunities
            </span>
          </motion.div>

          {}
          <motion.h1
            initial={{ opacity: 0, y: 34, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.05, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.1rem] leading-[0.95] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem]"
          >
            <span className="block text-white">Aryan Singh</span>
            <span className="grad-text block">Tariani</span>
          </motion.h1>

          {}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex min-h-[2.4rem] items-center gap-3"
          >
            <span
              className="hidden h-px w-10 sm:block"
              style={{ background: 'linear-gradient(90deg, rgb(var(--accent3-rgb)), transparent)' }}
            />
            <TypingText
              words={profile.roles}
              className="font-display text-base font-semibold tracking-tight sm:text-2xl lg:text-[1.7rem]"
            />
          </motion.div>

          {}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-xl text-[0.85rem] leading-relaxed text-smoke sm:mt-6 sm:text-lg"
          >
            {profile.subtitle}
          </motion.p>

          {}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.76, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
          >
            <MagneticButton
              size="lg"
              onClick={() => scrollToId('#projects')}
              trailingIcon={<ArrowRight size={16} />}
            >
              Explore Projects
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              size="lg"
              href={profile.resumeUrl}
              download
              icon={<Download size={16} />}
            >
              Download Resume
            </MagneticButton>

            <MagneticButton variant="outline" size="lg" onClick={() => scrollToId('#contact')} icon={<Mail size={16} />}>
              Contact Me
            </MagneticButton>
          </motion.div>

          {}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.92 }}
            className="mt-7 flex items-center gap-3 sm:mt-10"
          >
            <span className="hidden font-mono text-[0.62rem] tracking-[0.24em] text-smoke/45 uppercase sm:block">
              Find me
            </span>
            <span className="hidden h-px w-6 bg-white/12 sm:block" />
            <ul className="flex items-center gap-2.5">
              {socials.map((social, i) => {
                const Icon = socialIcons[social.icon]
                return (
                  <motion.li
                    key={social.label}
                    initial={{ opacity: 0, scale: 0.4, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.09, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    <a
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — ${social.handle}`}
                      title={social.label}
                      className="group glass relative flex flex-col items-center gap-1 rounded-xl p-2 text-smoke transition-all duration-400 hover:-translate-y-1.5 hover:scale-110 hover:rotate-[8deg] hover:text-white hover:shadow-[0_0_30px_-6px_rgb(var(--accent-rgb)/0.9)]"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                        style={{
                          background:
                            'linear-gradient(135deg, rgb(var(--accent-rgb) / 0.22), rgb(var(--accent3-rgb) / 0.12))',
                        }}
                      />
                      <Icon size={18} className="relative transition-transform duration-400 group-hover:scale-110" />
                      <span className="mt-1 text-[0.65rem] text-smoke">{social.label}</span>
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        </div>

        {}
        <motion.div
          initial={{ opacity: 0, scale: 0.75, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="relative shrink-0"
        >
          <div className="group relative h-[16rem] w-[12rem] sm:h-[25rem] sm:w-[19rem] lg:h-[29rem] lg:w-[22rem]">
            {}
            <span
              aria-hidden
              className="absolute -inset-3 animate-spin-slow rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)), transparent 70%)',
                WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
                mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
              }}
            />
            {}
            <span
              aria-hidden
              className="absolute -inset-8 animate-spin-slower rounded-full border border-dashed"
              style={{ borderColor: 'rgb(var(--accent-rgb) / 0.22)', animationDirection: 'reverse' }}
            />
            {}
            <span
              aria-hidden
              className="absolute -inset-10 animate-glow-pulse rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgb(var(--accent-rgb) / 0.28), rgb(var(--accent3-rgb) / 0.1) 50%, transparent 72%)',
              }}
            />

            {}
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                aria-hidden
                className="absolute inset-0 animate-spin-slow"
                style={{ animationDuration: `${13 + i * 6}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}
              >
                <span
                  className="absolute h-2 w-2 rounded-full"
                  style={{
                    top: '-4px',
                    left: `${28 + i * 22}%`,
                    background: i === 1 ? 'rgb(var(--accent3-rgb))' : 'rgb(var(--accent-rgb))',
                    boxShadow: `0 0 14px 3px ${i === 1 ? 'rgb(var(--accent3-rgb) / 0.8)' : 'rgb(var(--accent-rgb) / 0.8)'}`,
                  }}
                />
              </span>
            ))}

            {}
            <div
              className="relative h-full w-full animate-float overflow-hidden rounded-[2rem] border-2 transition-transform duration-700 ease-out group-hover:scale-[1.045] group-hover:rotate-2"
              style={{ borderColor: 'rgb(var(--accent-rgb) / 0.35)' }}
            >
              <img
                src={profile.photo}
                alt={`${profile.name} — ${profile.headline}`}
                width={480}
                height={480}
                loading="eager"
                
                fetchPriority="high"
                onError={(e) => {
                  
                  const img = e.currentTarget
                  if (!img.dataset.fallback) {
                    img.dataset.fallback = '1'
                    img.src = profile.photoFallback
                  }
                }}
                className="h-full w-full object-cover object-[center_38%] transition-transform duration-700 group-hover:scale-105"
              />
              {}
              <span
                aria-hidden
                className="absolute inset-0 rounded-[2rem] opacity-60 mix-blend-overlay"
                style={{
                  background:
                    'linear-gradient(150deg, rgb(var(--accent-rgb) / 0.35), transparent 45%, rgb(var(--accent3-rgb) / 0.28))',
                }}
              />
              <span
                aria-hidden
                className="absolute inset-0 translate-y-full rounded-[2rem] bg-gradient-to-t from-transparent via-white/12 to-transparent transition-transform duration-[1100ms] ease-out group-hover:-translate-y-full"
              />
            </div>

            {}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              className="glass-strong absolute -right-1 bottom-4 animate-float-slow rounded-xl px-3 py-2 sm:-right-6 sm:bottom-6 sm:rounded-2xl sm:px-4 sm:py-2.5"
            >
              <p className="font-mono text-[0.58rem] tracking-[0.2em] text-smoke/70 uppercase">Focus</p>
              <p className="font-display text-sm font-bold text-white">AI / ML</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              className="glass-strong absolute -left-3 -top-3 animate-float rounded-xl px-3 py-2 sm:-left-8 sm:top-8 sm:rounded-2xl sm:px-4 sm:py-2.5"
              style={{ animationDelay: '-3s' }}
            >
              <p className="font-mono text-[0.58rem] tracking-[0.2em] text-smoke/70 uppercase">Based in</p>
              <p className="font-display text-sm font-bold text-white">{profile.location}</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {}
      <motion.button
        type="button"
        onClick={() => scrollToId('#about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-smoke/55 transition-colors hover:text-white"
      >
        <span className="font-mono text-[0.58rem] tracking-[0.3em] uppercase">Scroll</span>
        <span className="relative grid h-9 w-[1.35rem] place-items-start rounded-full border border-white/15 pt-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full"
            style={{ background: 'rgb(var(--accent3-rgb))' }}
            animate={{ y: [0, 11, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <ChevronDown size={13} className="transition-transform duration-300 group-hover:translate-y-1" />
      </motion.button>

    </section>
  )
}
