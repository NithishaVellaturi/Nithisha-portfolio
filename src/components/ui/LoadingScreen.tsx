import { motion } from 'framer-motion'

export function LoadingScreen() {
  return (
    <motion.div
      className="flex min-h-screen items-center justify-center px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <div className="glass-panel-strong pulse-glow relative overflow-hidden rounded-[2rem] px-10 py-12 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.22),transparent_55%)]" />
        <motion.div
          className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-white/10 bg-white/5 text-2xl font-bold text-white"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          NV
        </motion.div>
        <motion.p
          className="relative mt-6 text-sm font-semibold uppercase tracking-[0.38em] text-sky-100/80"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          Building Portfolio Experience
        </motion.p>
        <div className="relative mt-6 h-2 w-56 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-sky-300 via-blue-500 to-blue-700"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.3, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
