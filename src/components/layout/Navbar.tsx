import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { navLinks, profile } from '@/data/profile'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { scrollToId, cn } from '@/lib/utils'

const SECTION_IDS = navLinks.map((l) => l.href.replace('#', ''))

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setMenuOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const lenis = window.__lenis as unknown as { stop?: () => void; start?: () => void } | undefined
    if (menuOpen) lenis?.stop?.()
    else lenis?.start?.()
  }, [menuOpen])

  const go = (href: string) => {
    setMenuOpen(false)
    
    window.setTimeout(() => scrollToId(href), menuOpen ? 260 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-[90] transition-all duration-500',
          scrolled ? 'py-2.5' : 'py-4',
        )}
      >
        <nav
          className={cn(
            'mx-auto flex max-w-[84rem] items-center justify-between gap-4 rounded-full px-4 transition-all duration-500 sm:px-5',
            scrolled
              ? 'glass-strong mx-4 h-14 shadow-[0_18px_50px_-24px_rgb(0_0_0/0.9)] sm:mx-8'
              : 'mx-4 h-16 border border-transparent sm:mx-8',
          )}
        >
          {/* Left Side: Burger (Mobile) & Logo (Desktop) */}
          <div className="flex shrink-0 items-center">
            {/* Burger Menu (Mobile Only) */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="glass grid h-10 w-10 shrink-0 place-items-center rounded-full text-white shadow-xl lg:hidden"
              style={{
                background: 'rgb(var(--accent-rgb) / 0.15)',
                border: '1px solid rgb(var(--accent-rgb) / 0.3)',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid place-items-center"
                >
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* Logo (Desktop Only) */}
            <button
              type="button"
              onClick={() => go('#home')}
              aria-label="Back to top"
              className="group hidden shrink-0 items-center gap-2.5 lg:flex"
            >
              <span className="relative grid h-9 w-9 place-items-center">
                <span
                  className="absolute inset-0 rounded-xl transition-transform duration-500 group-hover:rotate-[130deg]"
                  style={{
                    background: 'linear-gradient(135deg, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)))',
                    boxShadow: '0 0 22px -6px rgb(var(--accent-rgb) / 0.85)',
                  }}
                />
                <span className="relative font-display text-[0.7rem] font-extrabold text-white">
                  {profile.initials}
                </span>
              </span>
              <span className="hidden font-display text-sm font-bold tracking-tight text-white sm:block">
                Aryan<span style={{ color: 'rgb(var(--accent3-rgb))' }}>.</span>
              </span>
            </button>
          </div>

          {}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeId === id
              return (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => go(link.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 text-[0.82rem] font-medium transition-colors duration-300',
                      isActive ? 'text-white' : 'text-smoke hover:text-white',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{
                          background: 'rgb(var(--accent-rgb) / 0.14)',
                          border: '1px solid rgb(var(--accent-rgb) / 0.3)',
                          boxShadow: '0 0 20px -6px rgb(var(--accent-rgb) / 0.7)',
                        }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>

          {}
          <div className="flex shrink-0 items-center gap-2">

            <a
              href={profile.resumeUrl}
              download
              className="group relative hidden overflow-hidden rounded-full px-4 py-2 font-display text-[0.78rem] font-semibold text-white transition-transform duration-300 hover:scale-[1.04] active:scale-95 md:flex md:items-center md:gap-2"
              style={{
                background: 'linear-gradient(100deg, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)))',
                boxShadow: '0 0 26px -8px rgb(var(--accent-rgb) / 0.9)',
              }}
            >
              <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[800ms] group-hover:translate-x-[120%]" />
              <Download size={13} className="relative transition-transform duration-300 group-hover:translate-y-0.5" />
              <span className="relative">Resume</span>
            </a>
          </div>
        </nav>
      </motion.header>

      {}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[85] bg-ink/80 backdrop-blur-md lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="glass-strong fixed top-24 right-4 left-4 z-[86] overflow-hidden rounded-3xl p-3 lg:hidden"
              initial={{ opacity: 0, y: -18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const isActive = activeId === link.href.replace('#', '')
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.045, duration: 0.4 }}
                    >
                      <button
                        type="button"
                        onClick={() => go(link.href)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-base font-semibold transition-colors',
                          isActive ? 'text-white' : 'text-smoke',
                        )}
                        style={isActive ? { background: 'rgb(var(--accent-rgb) / 0.13)' } : undefined}
                      >
                        {link.label}
                        <span className="font-mono text-[0.62rem] text-smoke/40">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </button>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/8 pt-3">
                <a
                  href={profile.phoneHref}
                  className="glass rounded-2xl px-4 py-3 text-center font-display text-[0.8rem] font-semibold text-white"
                >
                  Call
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="rounded-2xl px-4 py-3 text-center font-display text-[0.8rem] font-semibold text-white"
                  style={{ background: 'linear-gradient(100deg, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)))' }}
                >
                  Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
