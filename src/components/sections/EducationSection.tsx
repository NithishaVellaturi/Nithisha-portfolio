import { FaGraduationCap } from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function EducationSection() {
  return (
    <section id="education" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation shaped by consistency and curiosity"
          description="A steady progression through school and engineering with strong fundamentals, disciplined learning, and a growing focus on software and frontend development."
        />
      </Reveal>

      <div className="relative mt-10">
        <div className="absolute top-0 bottom-0 left-6 hidden w-px bg-[linear-gradient(180deg,rgba(96,165,250,0.9),rgba(148,163,184,0.1))] md:block" />
        <div className="space-y-6">
          {portfolioData.education.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className="grid gap-5 md:grid-cols-[72px_1fr]"
            >
              <div className="hidden md:flex md:justify-center">
                <span className="glass-panel-strong relative z-10 mt-4 inline-flex h-12 w-12 items-center justify-center rounded-full text-sky-300">
                  <FaGraduationCap className="h-4 w-4" />
                </span>
              </div>
              <div className="glass-panel rounded-[1.85rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">
                      {item.period}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base text-[var(--text-secondary)]">
                      {item.institution}
                    </p>
                  </div>
                  <div className="rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-sm font-medium text-[var(--text-primary)]">
                    {item.result}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
