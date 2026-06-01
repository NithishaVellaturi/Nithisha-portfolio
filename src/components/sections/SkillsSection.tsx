import {
  FaCode,
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJs,
  FaMicrosoft,
  FaReact,
} from 'react-icons/fa6'
import { SiTailwindcss, SiTypescript } from 'react-icons/si'
import { portfolioData } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const skillIcons = {
  'React.js': FaReact,
  TypeScript: SiTypescript,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  'Tailwind CSS': SiTailwindcss,
  JavaScript: FaJs,
  Java: FaJava,
  Git: FaGitAlt,
  'VS Code': FaCode,
  'MS Office': FaMicrosoft,
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="Frontend strengths backed by practical tooling"
          description="A mix of UI engineering, typed React development, and everyday tools that support shipping clean, responsive, and maintainable products."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 xl:grid-cols-3">
        {portfolioData.skills.map((category, categoryIndex) => (
          <Reveal
            key={category.title}
            delay={categoryIndex * 0.08}
            className="glass-panel rounded-[2rem] p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/80">
              {category.title}
            </p>
            <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
              {category.description}
            </h3>

            <div className="mt-6 space-y-4">
              {category.skills.map((skill) => {
                const Icon = skillIcons[skill.name as keyof typeof skillIcons]

                return (
                  <div key={skill.name} className="rounded-[1.5rem] border border-[var(--border)] bg-white/4 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
                          <Icon className="h-5 w-5" />
                        </span>
                        <p className="font-semibold text-[var(--text-primary)]">{skill.name}</p>
                      </div>
                      <p className="text-sm font-medium text-[var(--text-muted)]">
                        {skill.proficiency}%
                      </p>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#1E40AF]"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
