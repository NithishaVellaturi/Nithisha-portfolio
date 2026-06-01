import { useState } from 'react'
import { FaBarsStaggered, FaXmark } from 'react-icons/fa6'
import type { NavigationItem } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { ButtonLink } from '../ui/ButtonLink'
import { ThemeToggle } from '../ui/ThemeToggle'

type NavbarProps = {
  navigation: NavigationItem[]
  resumeHref: string
}

export function Navbar({ navigation, resumeHref }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const activeSection = useActiveSection(navigation.map((item) => item.href.replace('#', '')))

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="glass-panel-strong section-shell rounded-full px-4 py-3 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E40AF] text-sm font-bold text-white">
              NV
            </span>
            <div className="hidden min-[460px]:block">
              <p className="headline-font text-sm font-bold text-[var(--text-primary)]">
                Nithisha Vellaturi
              </p>
              <p className="text-xs text-[var(--text-muted)]">Frontend Developer</p>
            </div>
          </a>

          <div className="hidden items-center gap-2 lg:flex">
            {navigation.map((item) => {
              const sectionId = item.href.replace('#', '')
              const isActive = activeSection === sectionId

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <ButtonLink href={resumeHref} download variant="secondary">
              Resume
            </ButtonLink>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((currentState) => !currentState)}
              className="glass-panel inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)]"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <FaXmark className="h-5 w-5" /> : <FaBarsStaggered className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div className="mt-4 space-y-2 rounded-[1.75rem] border border-[var(--border)] bg-black/10 p-3 lg:hidden">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/6 hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
            <ButtonLink href={resumeHref} download variant="secondary" className="mt-2 w-full">
              Download Resume
            </ButtonLink>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
