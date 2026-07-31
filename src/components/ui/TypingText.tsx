import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

type Props = {
  words: readonly string[]
  className?: string
  typeSpeed?: number
  deleteSpeed?: number
  holdTime?: number
  cursorClassName?: string
}


export function TypingText({
  words,
  className,
  typeSpeed = 78,
  deleteSpeed = 34,
  holdTime = 1900,
  cursorClassName,
}: Props) {
  const reduced = usePrefersReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState<'typing' | 'holding' | 'deleting'>('typing')

  useEffect(() => {
    if (reduced) return
    const word = words[wordIndex % words.length]

    let delay = typeSpeed
    let next = () => {}

    if (phase === 'typing') {
      if (text.length < word.length) {
        
        delay = typeSpeed + (Math.random() * 40 - 15)
        next = () => setText(word.slice(0, text.length + 1))
      } else {
        delay = holdTime
        next = () => setPhase('deleting')
      }
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        delay = deleteSpeed
        next = () => setText(word.slice(0, text.length - 1))
      } else {
        delay = 220
        next = () => {
          setWordIndex((i) => (i + 1) % words.length)
          setPhase('typing')
        }
      }
    }

    const id = window.setTimeout(next, delay)
    return () => window.clearTimeout(id)
  }, [text, phase, wordIndex, words, typeSpeed, deleteSpeed, holdTime, reduced])

  if (reduced) {
    return <span className={className}>{words[0]}</span>
  }

  return (
    <span className={cn('inline-flex items-center', className)} aria-live="polite" aria-atomic="true">
      <span className="grad-text-static">{text}</span>
      <span
        className={cn('ml-1 inline-block w-[3px] animate-blink self-stretch', cursorClassName)}
        style={{
          background: 'rgb(var(--accent3-rgb))',
          boxShadow: '0 0 12px 1px rgb(var(--accent3-rgb) / 0.85)',
          minHeight: '1em',
        }}
      />
      {}
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  )
}
