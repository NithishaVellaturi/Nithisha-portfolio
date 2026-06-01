import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6'
import type { ProjectSlide } from '../../data/portfolio'

type ProjectCarouselProps = {
  slides: ProjectSlide[]
}

function SlideFrame({ slide }: { slide: ProjectSlide }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-[#07111f] p-4 shadow-[0_24px_70px_rgba(2,8,23,0.42)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="rounded-full bg-white/6 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-sky-200/80">
          {slide.eyebrow}
        </span>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-white/8 bg-[linear-gradient(180deg,rgba(15,23,42,0.88),rgba(8,18,33,0.95))] p-4">
        {slide.view === 'analytics' ? (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {['Total Searches', 'Risk Trends', 'Valid Lookups'].map((label, index) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] p-4"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">{label}</p>
                  <p className="mt-3 text-xl font-semibold text-white">
                    {['1.2K', '14%', '89%'][index]}
                  </p>
                  <div className="mt-3 h-1.5 rounded-full bg-white/8">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                      style={{ width: `${[78, 54, 89][index]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Lookup Activity</p>
                  <span className="text-xs text-slate-400">Last 7 days</span>
                </div>
                <div className="flex h-36 items-end gap-3">
                  {[32, 58, 45, 76, 54, 84, 67].map((height) => (
                    <div key={height} className="flex-1 rounded-t-2xl bg-gradient-to-t from-blue-700 to-sky-300" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                <p className="text-sm font-semibold text-white">Top Carriers</p>
                <div className="mt-5 space-y-4">
                  {[
                    ['Airtel', '72%'],
                    ['Jio', '63%'],
                    ['Vi', '38%'],
                  ].map(([carrier, score]) => (
                    <div key={carrier}>
                      <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                        <span>{carrier}</span>
                        <span>{score}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/8">
                        <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-600" style={{ width: score }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {slide.view === 'lookup' ? (
          <div className="grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Search Panel</p>
              <div className="mt-4 rounded-2xl border border-white/8 bg-slate-950/70 p-3 text-sm text-slate-300">
                +91 93477 92898
              </div>
              <div className="mt-3 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-700 px-4 py-3 text-center text-sm font-semibold text-white">
                Track Number
              </div>
              <div className="mt-4 space-y-3">
                {['Country: India', 'Carrier: Airtel', 'Risk: Medium'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  'Number Information',
                  'Carrier Information',
                  'Location Information',
                  'Spam Analysis',
                ].map((title) => (
                  <div key={title} className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <div className="mt-4 space-y-2">
                      <div className="h-2 rounded-full bg-white/8" />
                      <div className="h-2 w-5/6 rounded-full bg-white/8" />
                      <div className="h-2 w-2/3 rounded-full bg-white/8" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Lookup History</p>
                  <span className="text-xs text-slate-400">Recent checks</span>
                </div>
                <div className="space-y-3">
                  {['+91 9864 220198', '+91 8790 112345', '+91 7075 889901'].map((number) => (
                    <div key={number} className="flex items-center justify-between rounded-2xl border border-white/8 bg-slate-950/65 px-3 py-3 text-sm text-slate-300">
                      <span>{number}</span>
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                        Verified
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {slide.view === 'risk' ? (
          <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.32),transparent_24%),radial-gradient(circle_at_70%_35%,rgba(59,130,246,0.26),transparent_22%),linear-gradient(180deg,rgba(2,6,23,0.96),rgba(15,23,42,0.85))] p-4">
              <div className="grid h-64 gap-4 rounded-[1.15rem] border border-dashed border-white/10 bg-black/10 p-4 md:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Verification Summary
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      ['Number validity', 'Verified'],
                      ['Carrier confidence', 'High'],
                      ['Lookup freshness', 'Realtime'],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between rounded-2xl bg-slate-950/65 px-3 py-3 text-sm"
                      >
                        <span className="text-slate-400">{label}</span>
                        <span className="font-medium text-white">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Signal Mix
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      ['Spam score', '64%'],
                      ['Risk level', '58%'],
                      ['Review status', '88%'],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                          <span>{label}</span>
                          <span>{value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/8">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600"
                            style={{ width: value }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Current Assessment</p>
                  <span className="rounded-full bg-amber-400/12 px-3 py-1 text-xs text-amber-200">
                    Medium Risk
                  </span>
                </div>
                <div className="h-3 rounded-full bg-white/8">
                  <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-rose-400" />
                </div>
                <p className="mt-3 text-sm text-slate-300">Spam score: 64%</p>
              </div>
              <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                <p className="text-sm font-semibold text-white">Decision Signals</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Verification', 'Completed'],
                    ['Signal quality', 'Structured'],
                    ['Response time', '< 1 sec'],
                    ['Status', 'Public-first'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-slate-950/70 px-3 py-3">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{label}</p>
                      <p className="mt-2 text-sm text-slate-200">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export function ProjectCarousel({ slides }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const goToNext = () => {
    setCurrentIndex((previousIndex) => (previousIndex + 1) % slides.length)
  }

  useEffect(() => {
    if (slides.length <= 1 || shouldReduceMotion) {
      return
    }

    const interval = window.setInterval(() => {
      setCurrentIndex((previousIndex) => (previousIndex + 1) % slides.length)
    }, 4600)

    return () => {
      window.clearInterval(interval)
    }
  }, [shouldReduceMotion, slides.length])

  const currentSlide = slides[currentIndex]

  return (
    <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/80">
            Project Screens
          </p>
          <p className="mt-2 text-base text-[var(--text-secondary)]">{currentSlide.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((previousIndex) =>
                previousIndex === 0 ? slides.length - 1 : previousIndex - 1,
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition hover:bg-white/6"
            aria-label="Previous project screen"
          >
            <FaArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => goToNext()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition hover:bg-white/6"
            aria-label="Next project screen"
          >
            <FaArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.title}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35 }}
        >
          <SlideFrame slide={currentSlide} />
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {currentSlide.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-full border border-[var(--border)] bg-white/4 px-3 py-1.5 text-xs text-[var(--text-secondary)]"
            >
              {metric}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show ${slide.title}`}
              className={`h-2.5 rounded-full transition ${
                index === currentIndex
                  ? 'w-8 bg-sky-300'
                  : 'w-2.5 bg-white/25 hover:bg-white/45'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
