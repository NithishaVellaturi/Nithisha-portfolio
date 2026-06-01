import { FaClapperboard, FaPeopleGroup, FaWandMagicSparkles } from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const leadershipIcons = [FaClapperboard, FaPeopleGroup, FaWandMagicSparkles]

export function LeadershipSection() {
  return (
    <section id="leadership" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Leadership & Activities"
          title="Growth beyond code through contribution and collaboration"
          description="Experiences that reflect ownership, teamwork, and the kind of communication habits that strengthen engineering work."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 xl:grid-cols-3">
        {portfolioData.leadership.map((item, index) => {
          const Icon = leadershipIcons[index]

          return (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className="glass-panel group rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[var(--border-strong)]"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-sky-500/10 text-sky-300 transition group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-sm uppercase tracking-[0.26em] text-sky-300/80">
                {item.period}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-[var(--text-primary)]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {item.description}
              </p>

              <div className="mt-6 space-y-3">
                {item.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.3rem] border border-[var(--border)] bg-white/4 px-4 py-3 text-sm leading-7 text-[var(--text-secondary)]"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
