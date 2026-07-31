import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Mail, ChevronUp } from 'lucide-react'

const Github = (props: any) => <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="currentColor" stroke="none" style={props.style} {...props}><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>;
const Linkedin = (props: any) => <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="currentColor" stroke="none" style={props.style} {...props}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;

const links = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Aryan772005',
    color: '#f0f0f0',
    bg: '#24292e',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aryan-singh-tariani',
    color: '#fff',
    bg: '#0a66c2',
  },
  {
    icon: Code2,
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Aryan_Gladiator/',
    color: '#000',
    bg: '#ffa116',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:aryansinghtariani@gmail.com',
    color: '#fff',
    bg: '#ea4335',
  },
]

export function FollowMe() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 left-4 z-[80] md:bottom-6 md:left-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex flex-col gap-2.5"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: -20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -12, scale: 0.85 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.06,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                whileHover={{ scale: 1.08, x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="group/link relative flex h-11 w-11 items-center justify-center rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-xl"
                style={{ background: link.bg }}
                aria-label={link.label}
              >
                <link.icon size={18} style={{ color: link.color }} />
                {}
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 font-display text-xs font-bold text-ink opacity-0 shadow-xl transition-all duration-200 group-hover/link:opacity-100 group-hover/link:translate-x-0 -translate-x-1">
                  {link.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-12 w-12 items-center justify-center rounded-2xl font-display text-xs font-bold text-white shadow-xl transition-shadow duration-300 hover:shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, rgb(var(--accent-rgb)), rgb(var(--accent3-rgb)))',
          boxShadow: '0 0 28px -6px rgb(var(--accent-rgb) / 0.7)',
        }}
        aria-label={open ? 'Close social links' : 'Follow me'}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="grid place-items-center"
          >
            {open ? (
              <ChevronUp size={20} />
            ) : (
              <span className="text-[0.6rem] leading-none tracking-wider">
                hi!
              </span>
            )}
          </motion.span>
        </AnimatePresence>

        {}
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(var(--accent3-rgb))] opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[rgb(var(--accent3-rgb))]" />
          </span>
        )}
      </motion.button>
    </div>
  )
}
