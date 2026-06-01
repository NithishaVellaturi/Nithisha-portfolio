import { FaArrowUp, FaEnvelope, FaFileArrowDown, FaGithub, FaPhone } from 'react-icons/fa6'
import type { NavigationItem, SocialLink } from '../../data/portfolio'

type FooterProps = {
  navigation: NavigationItem[]
  socials: SocialLink[]
}

const socialIcons = {
  github: FaGithub,
  mail: FaEnvelope,
  phone: FaPhone,
  resume: FaFileArrowDown,
}

export function Footer({ navigation, socials }: FooterProps) {
  return (
    <footer className="section-shell px-0 pb-10">
      <div className="glass-panel mt-14 rounded-[2rem] px-6 py-8 md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <p className="headline-font text-2xl font-bold text-[var(--text-primary)]">
              Nithisha Vellaturi
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
              Frontend developer focused on modern React experiences, scalable UI architecture,
              and thoughtful product presentation.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/80">
              Quick Navigation
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-[var(--border)] pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {socials.map((social) => {
              const Icon = socialIcons[social.kind]

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.kind === 'github' ? '_blank' : undefined}
                  rel={social.kind === 'github' ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {social.label}
                </a>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm text-[var(--text-muted)]">
              © {new Date().getFullYear()} Nithisha Vellaturi. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-white/5"
            >
              <FaArrowUp className="h-3.5 w-3.5" />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
