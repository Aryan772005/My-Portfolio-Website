import { useEffect, useState } from 'react'

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]


export function useKonami(): [boolean, () => void] {
  const [active, setActive] = useState(false)

  useEffect(() => {
    let index = 0
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === SEQUENCE[index]) {
        index += 1
        if (index === SEQUENCE.length) {
          index = 0
          setActive((v) => !v)
        }
      } else {
        
        index = key === SEQUENCE[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.dataset.devmode = active ? 'on' : 'off'
  }, [active])

  return [active, () => setActive((v) => !v)]
}
