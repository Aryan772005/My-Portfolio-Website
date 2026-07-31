import { useEffect, useState } from 'react'

export type Accent = {
  id: string
  name: string
  
  primary: string
  secondary: string
  tertiary: string
  swatch: string
}

export const accents: Accent[] = [
  {
    id: 'verdant',
    name: 'Verdant',
    primary: '31 151 122',
    secondary: '74 119 112',
    tertiary: '208 241 216',
    swatch: 'linear-gradient(135deg,#1f977a,#d0f1d8)',
  },
  {
    id: 'ion',
    name: 'Ion',
    primary: '44 113 118',
    secondary: '60 143 142',
    tertiary: '193 232 222',
    swatch: 'linear-gradient(135deg,#2c7176,#c1e8de)',
  },
  {
    id: 'orchid',
    name: 'Orchid',
    primary: '119 92 137',
    secondary: '142 112 153',
    tertiary: '229 214 232',
    swatch: 'linear-gradient(135deg,#775c89,#e5d6e8)',
  },
  {
    id: 'flux',
    name: 'Flux',
    primary: '163 116 70',
    secondary: '129 137 96',
    tertiary: '239 231 191',
    swatch: 'linear-gradient(135deg,#a37446,#efe7bf)',
  },
  {
    id: 'matrix',
    name: 'Matrix',
    primary: '29 115 94',
    secondary: '53 141 111',
    tertiary: '180 229 198',
    swatch: 'linear-gradient(135deg,#1d735e,#b4e5c6)',
  },
]

const STORAGE_KEY = 'ast-accent-v2'


export function useAccent() {
  const [accentId, setAccentId] = useState<string>(() => {
    if (typeof window === 'undefined') return accents[0].id
    return localStorage.getItem(STORAGE_KEY) ?? accents[0].id
  })

  useEffect(() => {
    const accent = accents.find((a) => a.id === accentId) ?? accents[0]
    const root = document.documentElement
    root.style.setProperty('--accent-rgb', accent.primary)
    root.style.setProperty('--accent2-rgb', accent.secondary)
    root.style.setProperty('--accent3-rgb', accent.tertiary)
    try {
      localStorage.setItem(STORAGE_KEY, accent.id)
    } catch {
      
    }
  }, [accentId])

  return { accentId, setAccentId, accents }
}


export function readAccentRgb(which: 1 | 2 | 3 = 1): [number, number, number] {
  if (typeof window === 'undefined') return [31, 151, 122]
  const prop = which === 1 ? '--accent-rgb' : which === 2 ? '--accent2-rgb' : '--accent3-rgb'
  const raw = getComputedStyle(document.documentElement).getPropertyValue(prop).trim()
  const parts = raw.split(/\s+/).map(Number)
  return parts.length === 3 && parts.every((n) => !Number.isNaN(n))
    ? [parts[0], parts[1], parts[2]]
    : [31, 151, 122]
}
