import { FaBrain, FaCodeBranch, FaGraduationCap } from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const strengthIcons = [FaGraduationCap, FaBrain, FaCodeBranch]

export function AboutSection() {
  const { about } = portfolioData

  return (
    <section id="about" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="About Me"
          title="Engineering focus with a frontend-first mindset"
          description="I enjoy building interfaces that feel modern, thoughtful, and dependable, with equal attention to product experience and implementation quality."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="glass-panel rounded-[2rem] p-6 sm:p-8">
          <p className="text-base leading-8 text-[var(--text-secondary)] md:text-lg">
            {about.summary}
          </p>
          <p className="mt-5 text-base leading-8 text-[var(--text-secondary)] md:text-lg">
            {about.mindset}
          </p>

          <div className="mt-8 grid gap-4">
            {about.strengths.map((strength, index) => {
              const Icon = strengthIcons[index]

              return (
                <div
                  key={strength}
                  className="rounded-[1.5rem] border border-[var(--border)] bg-white/4 p-4"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-[var(--text-secondary)]">{strength}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className="glass-panel rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <p className="text-sm uppercase tracking-[0.22em] text-sky-300/80">{stat.label}</p>
              <p className="mt-5 text-4xl font-bold text-[var(--text-primary)]">
                {stat.value}
                {stat.suffix ? <span className="text-2xl text-sky-300">{stat.suffix}</span> : null}
              </p>
              <div className="mt-6 h-1.5 rounded-full bg-white/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#60A5FA] to-[#2563EB]"
                  style={{ width: `${72 + index * 6}%` }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
