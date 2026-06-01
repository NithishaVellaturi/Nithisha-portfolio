import { useEffect, useEffectEvent, useState } from 'react'

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '')

  const updateActiveSection = useEffectEvent(() => {
    const viewportOffset = window.innerHeight * 0.28 + 96
    let currentSection = sectionIds[0] ?? ''

    sectionIds.forEach((sectionId) => {
      const section = document.getElementById(sectionId)

      if (!section) {
        return
      }

      const top = section.getBoundingClientRect().top

      if (top - viewportOffset <= 0) {
        currentSection = sectionId
      }
    })

    setActiveSection(currentSection)
  })

  useEffect(() => {
    if (sectionIds.length === 0) {
      return
    }

    const frame = window.requestAnimationFrame(() => {
      updateActiveSection()
    })

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [sectionIds])

  return activeSection
}
