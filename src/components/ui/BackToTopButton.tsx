import { useEffect, useEffectEvent, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa6'

export function BackToTopButton() {
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 680 : false,
  )

  const updateVisibility = useEffectEvent(() => {
    setVisible(window.scrollY > 680)
  })

  useEffect(() => {
    window.addEventListener('scroll', updateVisibility, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateVisibility)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`glass-panel fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full text-[var(--text-primary)] transition-all duration-300 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      aria-label="Back to top"
    >
      <FaArrowUp className="h-4 w-4" />
    </button>
  )
}
