import { FaBriefcase, FaCheck } from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function ExperienceSection() {
  const experience = portfolioData.experience[0]

  return (
    <section id="experience" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on internship experience in collaborative frontend delivery"
          description="A focused internship where UI implementation, review culture, debugging, and code quality were all part of the day-to-day workflow."
        />
      </Reveal>

      <div className="mt-10">
        <Reveal className="grid gap-6 lg:grid-cols-[120px_1fr]">
          <div className="relative hidden lg:flex lg:justify-center">
            <div className="absolute top-0 bottom-0 w-px bg-[linear-gradient(180deg,rgba(96,165,250,0.9),rgba(148,163,184,0.08))]" />
            <span className="glass-panel-strong relative mt-6 inline-flex h-16 w-16 items-center justify-center rounded-full text-sky-300">
              <FaBriefcase className="h-5 w-5" />
            </span>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">
                  {experience.period}
                </p>
                <h3 className="mt-4 text-3xl font-bold text-[var(--text-primary)]">
                  {experience.role}
                </h3>
                <p className="mt-2 text-lg text-[var(--text-secondary)]">
                  {experience.company} • {experience.location}
                </p>
              </div>
              <div className="rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-sm text-[var(--text-secondary)]">
                Internship Timeline
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {experience.responsibilities.map((responsibility) => (
                <div
                  key={responsibility}
                  className="rounded-[1.5rem] border border-[var(--border)] bg-white/4 p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                      <FaCheck className="h-3 w-3" />
                    </span>
                    <p className="text-sm leading-7 text-[var(--text-secondary)]">{responsibility}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
