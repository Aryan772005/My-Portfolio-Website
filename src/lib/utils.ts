
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}


export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)


export const lerp = (a: number, b: number, t: number) => a + (b - a) * t


export function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}


export function scrollToId(id: string) {
  const el = document.querySelector(id.startsWith('#') ? id : `#${id}`)
  if (!el) return
  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.35 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

declare global {
  interface Window {
    __lenis?: { scrollTo: (t: string | number | HTMLElement, o?: Record<string, unknown>) => void }
  }
}
