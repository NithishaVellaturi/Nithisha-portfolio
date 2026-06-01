import { Suspense, lazy } from 'react'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { AboutSection } from '../components/sections/AboutSection'
import { EducationSection } from '../components/sections/EducationSection'
import { ExperienceSection } from '../components/sections/ExperienceSection'
import { HeroSection } from '../components/sections/HeroSection'
import { LeadershipSection } from '../components/sections/LeadershipSection'
import { SkillsSection } from '../components/sections/SkillsSection'
import { BackToTopButton } from '../components/ui/BackToTopButton'
import { portfolioData } from '../data/portfolio'

const ProjectsSection = lazy(() => import('../components/sections/ProjectsSection'))
const ContactSection = lazy(() => import('../components/sections/ContactSection'))

function SectionFallback({ title }: { title: string }) {
  return (
    <div className="section-shell py-18 md:py-24">
      <div className="glass-panel rounded-[2rem] p-8 text-sm text-[var(--text-secondary)]">
        Loading {title}...
      </div>
    </div>
  )
}

export default function PortfolioPage() {
  return (
    <div className="pb-2">
      <Navbar
        navigation={portfolioData.navigation}
        resumeHref={portfolioData.personal.resumeHref}
      />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <Suspense fallback={<SectionFallback title="featured project" />}>
          <ProjectsSection />
        </Suspense>
        <EducationSection />
        <LeadershipSection />
        <Suspense fallback={<SectionFallback title="contact section" />}>
          <ContactSection />
        </Suspense>
      </main>
      <Footer navigation={portfolioData.navigation} socials={portfolioData.socials} />
      <BackToTopButton />
    </div>
  )
}
