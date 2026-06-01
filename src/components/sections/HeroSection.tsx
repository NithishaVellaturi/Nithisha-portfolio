import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaArrowRight, FaDownload, FaEnvelope } from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { AnimatedBadge } from '../ui/AnimatedBadge'
import { ButtonLink } from '../ui/ButtonLink'

export function HeroSection() {
  const { personal, heroHighlights, heroRotatingLabels } = portfolioData
  const [isProfileImageAvailable, setIsProfileImageAvailable] = useState(true)

  return (
    <section id="home" className="section-anchor section-shell px-0 pt-10 pb-18 md:pt-16 md:pb-24">
      <div className="grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="glass-panel inline-flex rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.26em] text-sky-200/80">
            {personal.introPill}
          </span>

          <div className="mt-6">
            <AnimatedBadge labels={heroRotatingLabels} />
          </div>

          <h1 className="headline-font mt-6 max-w-3xl text-5xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl xl:text-7xl">
            {personal.name}
          </h1>
          <p className="mt-5 text-xl font-semibold text-sky-300 md:text-2xl">
            {personal.title}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--text-secondary)] md:text-lg">
            {personal.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <ButtonLink href={personal.resumeHref} download variant="primary">
              <FaDownload className="h-4 w-4" />
              Download Resume
            </ButtonLink>
            <ButtonLink href="#projects" variant="secondary">
              View Projects
              <FaArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              <FaEnvelope className="h-4 w-4" />
              Contact Me
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {heroHighlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-sm text-[var(--text-secondary)]"
              >
                {highlight}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              ['01', 'Internship Experience'],
              ['05+', 'Projects Delivered'],
            ].map(([value, label]) => (
              <div key={label} className="glass-panel rounded-[1.4rem] px-5 py-4">
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative lg:pt-4"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -top-8 -right-6 h-24 w-24 rounded-full bg-sky-400/18 blur-3xl" />
          <div className="absolute -left-6 bottom-6 h-32 w-32 rounded-full bg-blue-700/18 blur-3xl" />
          <div className="relative ml-auto max-w-[28rem] space-y-4">
            <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-slate-950/30 p-3 shadow-[0_28px_80px_rgba(2,8,23,0.42)] backdrop-blur-sm">
              <div className="relative h-[25rem] overflow-hidden rounded-[1.7rem] sm:h-[27rem]">
                {isProfileImageAvailable ? (
                  <img
                    src={personal.profileImageSrc}
                    alt={personal.profileImageAlt}
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: personal.profileImagePosition,
                      transform: `scale(${personal.profileImageScale})`,
                    }}
                    onError={() => setIsProfileImageAvailable(false)}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center text-sm leading-7 text-slate-300">
                    Add your exact portrait as
                    <br />
                    <span className="font-semibold text-white">public/profile-photo.jpg</span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.12),transparent_36%),linear-gradient(180deg,rgba(2,6,23,0.02)_0%,rgba(2,6,23,0.14)_55%,rgba(2,6,23,0.48)_100%)]" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-panel float-card rounded-[1.5rem] p-5">
                <p className="text-sm text-slate-400">Recent Build</p>
                <p className="mt-2 text-xl font-semibold text-white">TrackSecure</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Phone number intelligence platform with analytics, lookup history, and clear risk context.
                </p>
              </div>

              <div className="glass-panel rounded-[1.5rem] p-5">
                <p className="text-sm text-slate-400">Working Style</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Clean code', 'Fast learner', 'Team reviews', 'UI polish'].map((label) => (
                    <span key={label} className="rounded-full bg-white/6 px-3 py-1.5 text-xs text-slate-200">
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
