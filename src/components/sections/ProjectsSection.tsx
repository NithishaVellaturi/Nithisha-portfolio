import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { ProjectCarousel } from '../projects/ProjectCarousel'
import { ButtonLink } from '../ui/ButtonLink'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export default function ProjectsSection() {
  const { project, projectSlides } = portfolioData

  return (
    <section id="projects" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow={project.eyebrow}
          title={`${project.name} - ${project.subtitle}`}
          description="A featured case study that demonstrates product thinking, modern frontend execution, and full-stack awareness in a SaaS-inspired application."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="glass-panel rounded-[2rem] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">Case Study</p>
          <h3 className="mt-4 text-3xl font-bold text-[var(--text-primary)]">{project.name}</h3>
          <p className="mt-2 text-lg text-[var(--text-secondary)]">{project.subtitle}</p>
          <p className="mt-6 text-base leading-8 text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300/80">
              Tech Stack
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border)] bg-white/4 px-4 py-2 text-sm text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300/80">
              Project Features
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-[1.35rem] border border-[var(--border)] bg-white/4 px-4 py-3 text-sm text-[var(--text-secondary)]"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink
              href={project.liveDemoHref}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              <FaArrowUpRightFromSquare className="h-4 w-4" />
              Live Demo
            </ButtonLink>
            <ButtonLink
              href={project.sourceHref}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              <FaGithub className="h-4 w-4" />
              GitHub Repository
            </ButtonLink>
          </div>
          {project.note && (
            <p className="mt-4 text-sm text-[var(--text-muted)]">{project.note}</p>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <ProjectCarousel slides={projectSlides} />
        </Reveal>
      </div>
    </section>
  )
}
