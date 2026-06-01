import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

type AnimatedBadgeProps = {
  labels: string[]
}

export function AnimatedBadge({ labels }: AnimatedBadgeProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (labels.length <= 1) {
      return
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((previousIndex) => (previousIndex + 1) % labels.length)
    }, 2400)

    return () => window.clearInterval(timer)
  }, [labels])

  return (
    <div className="glass-panel inline-flex min-h-12 items-center overflow-hidden rounded-full px-4 py-2.5 text-sm font-medium text-sky-100">
      <span className="mr-3 inline-flex h-2.5 w-2.5 rounded-full bg-sky-300" />
      <AnimatePresence mode="wait">
        <motion.span
          key={labels[currentIndex]}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          {labels[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
