import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from './useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

type RevealOptions = {
  
  selector?: string
  stagger?: number
  y?: number
  duration?: number
  start?: string
  once?: boolean
}


export function useReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const { selector = '.reveal', stagger = 0.08, y = 34, duration = 0.9, start = 'top 82%', once = true } = options

  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets = selector ? Array.from(el.querySelectorAll<HTMLElement>(selector)) : [el]
    if (!targets.length) return

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0, filter: 'none', clearProps: 'all' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y, filter: 'blur(7px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration,
          stagger,
          ease: 'expo.out',
          clearProps: 'filter,transform',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: once ? 'play none none none' : 'play none none reverse',
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [selector, stagger, y, duration, start, once, reduced])

  return ref
}


export function useParallax<T extends HTMLElement>(speed = 0.25) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    })

    return () => ctx.revert()
  }, [speed, reduced])

  return ref
}
