import { AboutSection } from '@/components/home/about-section'
import { Hero } from '@/components/home/hero'
import { SkillsSection } from '@/components/home/skills-section'
import { CtaSection } from '@/components/cta-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SkillsSection />
      <AboutSection />
      <CtaSection />
    </>
  )
}
