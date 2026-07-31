import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, BadgeCheck, BriefcaseBusiness, Code2, Download, ExternalLink, GitFork, GraduationCap, Loader2, LockKeyhole, Mail, MapPin, Phone, Send, ShieldCheck, ChevronRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Modal } from '@/components/ui/Modal'
import { GlowBlob } from '@/components/fx/AuroraBackground'
import { certifications, education, experience } from '@/data/timeline'
import { projectCategories, projects, type ProjectCategory } from '@/data/projects'
import { profile, socials, isEmailjsConfigured, emailjsConfig } from '@/data/profile'
import { MaskWords, Reveal, revealProps } from '@/components/fx/Reveal'
import { useScrubProgress } from '@/hooks/useScrollFx'
import emailjs from '@emailjs/browser'

function Timeline({ items, icon: Icon }: { items: typeof experience; icon: typeof BriefcaseBusiness }) {
  
  
  const { ref, progress, reduced } = useScrubProgress<HTMLDivElement>(['start center', 'end end'])

  return <div ref={ref} className="relative mx-auto max-w-4xl">
    <div aria-hidden className="absolute top-5 bottom-5 left-5 w-px bg-[rgb(var(--accent-rgb)/.12)] md:left-1/2"/>
    <motion.div aria-hidden className="absolute top-5 bottom-5 left-5 w-px origin-top md:left-1/2" style={{ scaleY: reduced ? 1 : progress, background: 'linear-gradient(180deg, rgb(var(--accent3-rgb)/.85), rgb(var(--accent-rgb)/.5) 60%, transparent)', boxShadow: '0 0 12px 0 rgb(var(--accent-rgb)/.5)' }}/>

    {items.map((item, i) => <motion.article key={item.title} initial={{ opacity: 0, y: 34, x: i % 2 ? 34 : -34 }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .8, delay: i * .09, ease: [.16, 1, .3, 1] }} className={`relative mb-8 pl-14 md:w-[calc(50%-2rem)] md:pl-0 ${i % 2 ? 'md:ml-auto' : ''}`}>
      <motion.span initial={{ scale: 0, rotate: -45 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .6, delay: i * .09 + .18, ease: [.34, 1.56, .64, 1] }} className={`absolute top-4 left-0 z-10 grid h-10 w-10 place-items-center rounded-xl border border-[rgb(var(--accent-rgb)/.4)] bg-ink text-[rgb(var(--accent3-rgb))] shadow-[0_0_24px_-8px_rgb(var(--accent-rgb)/.8)] ${i % 2 ? 'md:hidden' : 'md:left-auto md:right-[-3.3rem]'}`}>
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-xl border border-[rgb(var(--accent-rgb)/.5)]"/>
        <Icon size={16} className="relative"/>
      </motion.span>
      {i % 2 === 1 && <motion.span initial={{ scale: 0, rotate: -45 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .6, delay: i * .09 + .18, ease: [.34, 1.56, .64, 1] }} className="hidden md:grid absolute top-4 left-[-3.3rem] h-10 w-10 place-items-center rounded-xl border border-[rgb(var(--accent-rgb)/.4)] bg-ink text-[rgb(var(--accent3-rgb))]">
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-xl border border-[rgb(var(--accent-rgb)/.5)]"/>
        <Icon size={16} className="relative"/>
      </motion.span>}
      <GlassCard className="p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-mono text-[.65rem] tracking-[.16em] text-[rgb(var(--accent3-rgb))] uppercase">{item.period}</p><h3 className="mt-1 text-lg">{item.title}</h3><p className="mt-1 text-sm text-smoke">{item.org}</p></div><span className="chip">{item.type}</span></div><p className="mt-4 text-sm leading-relaxed text-smoke">{item.description}</p><ul className="mt-4 space-y-2">{item.points.slice(0, 2).map((point) => <li className="flex gap-2 text-xs leading-relaxed text-fog" key={point}><ChevronRight size={12} className="mt-1 shrink-0 text-[rgb(var(--accent3-rgb))]"/>{point}</li>)}</ul>{item.tech && <div className="mt-5 flex flex-wrap gap-1.5">{item.tech.map((tech) => <span key={tech} className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[.6rem] text-smoke">{tech}</span>)}</div>}</GlassCard>
    </motion.article>)}</div>
}

function Projects() {
  const [category, setCategory] = useState<ProjectCategory>('All')
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null)
  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category)
  return <section id="projects" className="section"><GlowBlob className="-left-56 top-1/4 opacity-55" tone={1}/><SectionHeading eyebrow="Featured work" index="04" title={<>Ideas, made <span className="grad-text">tangible</span></>} description="A selection of machine learning, data and product work. Each project begins with a question and ends with something useful."/>
    <div className="no-scrollbar mb-8 -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">{projectCategories.map((item, i) => <motion.button key={item} onClick={() => setCategory(item)} initial={{ opacity: 0, y: 14, scale: .9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .5, delay: i * .06, ease: [.34, 1.56, .64, 1] }} whileHover={{ y: -2 }} whileTap={{ scale: .94 }} className="shrink-0 rounded-full border px-4 py-2 font-display text-xs font-semibold transition" style={category === item ? { borderColor: 'rgb(var(--accent-rgb) / .6)', background: 'rgb(var(--accent-rgb) / .16)', color: 'white' } : { borderColor: 'rgb(255 255 255 / .1)', color: '#9ca3af' }}>{item}</motion.button>)}</div>
    <motion.div layout className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3"><AnimatePresence mode="popLayout">{visible.map((project, i) => <motion.article layout key={project.slug} initial={{ opacity: 0, y: 44, rotateX: -22, scale: .95 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, margin: '-80px' }} exit={{ opacity: 0, scale: .94, filter: 'blur(8px)' }} transition={{ duration: .8, delay: (i % 3) * .1, ease: [.16, 1, .3, 1] }} style={{ transformPerspective: 1100 }} className="group"><GlassCard className="flex h-full flex-col overflow-hidden p-0"><div className="relative h-36 overflow-hidden sm:h-44" style={{ background: `linear-gradient(135deg, ${project.accent[0]}33, ${project.accent[1]}18)` }}><div className="absolute inset-0 grid-bg opacity-50 transition-transform duration-[1200ms] ease-out group-hover:scale-110"/><div className="absolute inset-0 grid place-items-center"><Code2 size={48} className="text-white/75 transition duration-500 group-hover:scale-125 group-hover:rotate-6"/></div><span aria-hidden className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-transparent via-white/15 to-transparent transition-transform duration-[1100ms] ease-out group-hover:-translate-y-full"/><span className="absolute top-4 right-4 rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[.6rem] text-white/80">{project.year}</span></div><div className="flex flex-1 flex-col p-5 sm:p-6"><p className="font-mono text-[.6rem] tracking-[.16em] text-[rgb(var(--accent3-rgb))] uppercase">{project.category}</p><h3 className="mt-2 text-lg sm:text-xl">{project.title}</h3><p className="mt-1 text-sm text-smoke">{project.tagline}</p><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-smoke sm:mt-4">{project.description}</p><div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">{project.tech.slice(0, 4).map((tech) => <span className="rounded-full bg-white/5 px-2 py-1 font-mono text-[.58rem] text-smoke" key={tech}>{tech}</span>)}</div><button onClick={() => setSelected(project)} className="mt-5 flex items-center gap-2 self-start font-display text-sm font-bold text-white sm:mt-6">Case study <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></button></div></GlassCard></motion.article>)}</AnimatePresence></motion.div>
    <Modal open={Boolean(selected)} onClose={() => setSelected(null)} labelledBy="project-modal-title">{selected && <div className="p-7 sm:p-9"><h2 id="project-modal-title" className="mb-5 pr-10 text-2xl">{selected.title}</h2><p className="text-sm leading-relaxed text-smoke">{selected.description}</p><h4 className="mt-6 text-base">What I built</h4><ul className="mt-3 space-y-2">{selected.highlights.map((item) => <li key={item} className="flex gap-2 text-sm text-fog"><BadgeCheck size={16} className="shrink-0 text-[rgb(var(--accent3-rgb))]"/>{item}</li>)}</ul><div className="mt-7 flex flex-wrap gap-3">{selected.github && <a className="chip" href={selected.github} target="_blank" rel="noreferrer"><GitFork size={14}/> Source code</a>}{selected.demo && <a className="chip" href={selected.demo} target="_blank" rel="noreferrer"><ExternalLink size={14}/> Live demo</a>}</div></div>}</Modal>
  </section>
}

type SendStatus = 'idle' | 'sending' | 'sent' | 'error' | 'fallback'

export function PortfolioSections() {
  const [status, setStatus] = useState<SendStatus>('idle')
  const [errorDetail, setErrorDetail] = useState('')

  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const name = String(fd.get('name') ?? '').trim()
    const email = String(fd.get('email') ?? '').trim()
    const message = String(fd.get('message') ?? '').trim()

    if (!isEmailjsConfigured) {
      
      
      openMailClient(name, email, message)
      setStatus('fallback')
      return
    }

    setStatus('sending')
    setErrorDetail('')
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          
          
          
          
          name,
          email,
          message,
          from_name: name,
          from_email: email,
          reply_to: email,
          to_email: profile.email,
        },
        { publicKey: emailjsConfig.publicKey },
      )
      setStatus('sent')
      form.reset()
    } catch (err: unknown) {
      
      
      const text =
        typeof err === 'object' && err !== null && 'text' in err
          ? String((err as { text: unknown }).text)
          : err instanceof Error
            ? err.message
            : 'Unknown error'
      console.error('EmailJS send failed:', err)
      setErrorDetail(text)
      setStatus('error')
    }
  }

  function openMailClient(name: string, email: string, message: string) {
    const subject = encodeURIComponent(`Portfolio message from ${name || 'a visitor'}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return <>
  <section id="experience" className="section"><SectionHeading eyebrow="Experience" index="03" title={<>The path so <span className="grad-text">far</span></>} description="A growing body of practical experience across data, machine learning, systems and product development."/><Timeline items={experience} icon={BriefcaseBusiness}/></section>
  <section id="security" className="section"><SectionHeading eyebrow="Cybersecurity" index="04" title={<>Security-minded by <span className="grad-text">default.</span></>} description="Learning security as an engineering discipline: understanding systems deeply, reducing risk early, and building software that is safer by design."/>
    <div className="grid gap-5 md:grid-cols-3">{[
      { icon: ShieldCheck, title: 'Secure foundations', body: 'Linux environments, shell tooling and networking fundamentals are part of how I develop and learn.' },
      { icon: LockKeyhole, title: 'Responsible practice', body: 'I focus on authorised learning environments, practical hardening and understanding common web and system risks.' },
      { icon: Code2, title: 'Build with care', body: 'Security is considered alongside product work—from handling data carefully to keeping dependencies and interfaces intentional.' },
    ].map((card, i) => { const CardIcon = card.icon; return <motion.div key={card.title} {...revealProps('flip', i * .12, { duration: .9 })} style={{ transformPerspective: 1100 }} className="group"><GlassCard className="h-full p-7"><CardIcon className="mb-7 text-[rgb(var(--accent3-rgb))] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"/><h3 className="text-lg">{card.title}</h3><p className="mt-3 text-sm leading-relaxed text-smoke">{card.body}</p></GlassCard></motion.div> })}</div>
  </section>
  <Projects />
  <section id="certifications" className="section"><SectionHeading eyebrow="Certifications" index="05" title={<>Proof of <span className="grad-text">practice</span></>} description="Structured learning that supports the work: fundamentals first, then applied depth."/><div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">{certifications.map((cert, i) => <motion.div key={cert.title} initial={{ opacity: 0, y: 40, rotateY: -24, scale: .94 }} whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .8, delay: i * .09, ease: [.16, 1, .3, 1] }} style={{ transformPerspective: 1000 }} className="group"><GlassCard className="flex h-full flex-col overflow-hidden p-0">{cert.thumbnailUrl ? <a href={cert.credentialUrl || '#'} target="_blank" rel="noreferrer" className="relative block h-36 cursor-pointer border-b border-white/5 bg-white/95 rounded-t-[inherit] sm:h-44"><img src={cert.thumbnailUrl} alt={cert.title} className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105" /></a> : <div className="px-6 pt-6"><Award className="mb-4 animate-bob text-[rgb(var(--accent3-rgb))] transition-transform duration-500 group-hover:scale-110" style={{ animationDelay: `${i * -0.7}s` }}/></div>}<div className="flex flex-1 flex-col p-5 pt-3 sm:p-6 sm:pt-4"><span className="font-mono text-[.62rem] tracking-[.15em] text-smoke/60 uppercase">{cert.issuer} · {cert.year}</span><h3 className="mt-2 text-base">{cert.title}</h3><p className="mt-2 text-sm leading-relaxed text-smoke sm:mt-3">{cert.blurb}</p><div className="mt-auto pt-4 flex items-center justify-between sm:pt-5"><span className="inline-block rounded-full px-2.5 py-1 font-mono text-[.58rem]" style={{ background: cert.status === 'earned' ? 'rgb(var(--accent3-rgb) / .12)' : 'rgb(var(--accent-rgb) / .15)', color: 'rgb(var(--accent3-rgb))' }}>{cert.status}</span></div></div></GlassCard></motion.div>)}</div></section>
  <section id="education" className="section"><SectionHeading eyebrow="Education" index="06" title={<>Built on <span className="grad-text">fundamentals</span></>} description="The theory informs the build; the build keeps the theory honest."/><Timeline items={education} icon={GraduationCap}/></section>
  <section id="contact" className="section"><Reveal variant="scale" duration={1} margin="-90px"><div className="glass-strong glow-hover glass-reflect border-anim relative overflow-hidden rounded-2xl p-5 sm:rounded-[2rem] sm:p-7 md:p-12"><GlowBlob className="-right-48 -top-52 opacity-65" tone={3}/><div className="relative grid gap-8 sm:gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><Reveal variant="up" delay={.12}><p className="eyebrow">Contact</p></Reveal><h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl"><MaskWords delay={.18} className="flex flex-wrap items-end">{<>Let's build something <span className="grad-text">useful.</span></>}</MaskWords></h2><Reveal variant="up" delay={.32}><p className="mt-4 max-w-md text-sm leading-relaxed text-smoke sm:mt-5 sm:text-base">Have a project, an opportunity, or an interesting problem? I'd love to hear about it.</p></Reveal><div className="mt-6 space-y-3 text-sm sm:mt-8 sm:space-y-4">{[[Phone, profile.phone, profile.phoneHref], [Mail, profile.email, `mailto:${profile.email}`], [MapPin, profile.location, '#']].map(([Icon, label, href], i) => { const ContactIcon = Icon as typeof Phone; return <motion.a key={String(label)} href={String(href)} {...revealProps('left', .1 + i * .09, { duration: .7 })} whileHover={{ x: 5 }} className="flex items-center gap-3 text-smoke transition-colors hover:text-white"><ContactIcon size={17} className="text-[rgb(var(--accent3-rgb))]"/>{String(label)}</motion.a> })}</div><div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">{socials.map((social, i) => <motion.a key={social.label} href={social.href} target="_blank" rel="noreferrer" {...revealProps('scale', .35 + i * .08, { duration: .6 })} whileHover={{ y: -3, scale: 1.06 }} whileTap={{ scale: .95 }} className="chip">{social.label}</motion.a>)}</div></div><form onSubmit={handleSubmit} className="grid gap-3 sm:gap-4"><label className="text-sm text-smoke">Name<input required name="name" disabled={status === 'sending'} className="mt-2 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-[rgb(var(--accent3-rgb)/.7)] disabled:opacity-60" placeholder="Your name"/></label><label className="text-sm text-smoke">Email<input required type="email" name="email" disabled={status === 'sending'} className="mt-2 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-[rgb(var(--accent3-rgb)/.7)] disabled:opacity-60" placeholder="you@example.com"/></label><label className="text-sm text-smoke">Message<textarea required name="message" rows={4} disabled={status === 'sending'} className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-[rgb(var(--accent3-rgb)/.7)] disabled:opacity-60" placeholder="Tell me a little about it…"/></label>
      <button type="submit" disabled={status === 'sending'} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-display font-bold text-white transition-transform duration-300 hover:scale-[1.015] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-70" style={{ background: 'linear-gradient(100deg, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)))' }}>
        {status === 'sending' ? <><Loader2 size={16} className="animate-spin"/>Sending…</> : status === 'sent' ? <><BadgeCheck size={16}/>Message sent — thank you!</> : <><Send size={16}/>Send message</>}
      </button>

      <AnimatePresence mode="wait">
        {status === 'sent' && <motion.p key="ok" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-xs text-[rgb(var(--accent3-rgb))]">Delivered to {profile.email}. I’ll reply soon.</motion.p>}
        {status === 'error' && <motion.p key="err" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-xs text-smoke">Couldn’t send{errorDetail ? ` (${errorDetail})` : ''}. <a className="underline hover:text-white" href={`mailto:${profile.email}`}>Email me directly</a>.</motion.p>}
        {status === 'fallback' && <motion.p key="fb" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-xs text-smoke">Opening your mail app — or write to <a className="underline hover:text-white" href={`mailto:${profile.email}`}>{profile.email}</a>.</motion.p>}
      </AnimatePresence>

      <a href={profile.resumeUrl} download className="flex items-center justify-center gap-2 text-sm text-smoke hover:text-white"><Download size={15}/> Download résumé</a></form></div></div></Reveal></section>
  <motion.footer {...revealProps('up', 0, { duration: .8, margin: '-40px' })} className="border-t border-white/8 px-5 py-8 text-center font-mono text-xs text-smoke/55">© {new Date().getFullYear()} {profile.name}. Crafted with curiosity and care.</motion.footer>
</> }
