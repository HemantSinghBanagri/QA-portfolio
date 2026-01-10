import { HeroSection } from "@/components/sections/HeroSection"
import { SkillsSection } from "@/components/sections/SkillsSection"
import { ProjectsSection } from "@/components/sections/ProjectsSection"
import { QAArtifactsSection } from "@/components/sections/QAArtifactsSection"
import { APITestingSection } from "@/components/sections/APITestingSection"
import { AgileSection } from "@/components/sections/AgileSection"
import { ExperienceSection } from "@/components/sections/ExperienceSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navigation />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <QAArtifactsSection />
      <APITestingSection />
      <AgileSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

