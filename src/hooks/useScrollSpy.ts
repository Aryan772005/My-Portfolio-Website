import { useEffect, useState } from 'react'


export function useScrollSpy(ids: readonly string[], offset = 96): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id.replace('#', '')))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const onScroll = () => {
      const line = window.scrollY + offset + 40
      let current = sections[0].id

      for (const section of sections) {
        if (section.offsetTop <= line) current = section.id
      }

      
      
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 80) {
        current = sections[sections.length - 1].id
      }

      setActiveId((prev) => (prev === current ? prev : current))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, offset])

  return activeId
}
