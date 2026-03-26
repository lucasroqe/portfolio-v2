import { About } from "@/features/portfolio/components/v2/about"
import { Education } from "@/features/portfolio/components/v2/education"
import { Experiences } from "@/features/portfolio/components/v2/experiences"
import { ProfileHeader } from "@/features/portfolio/components/v2/profile-header"
import { Projects } from "@/features/portfolio/components/v2/projects"
import { SectionDivider } from "@/features/portfolio/components/v2/section-divider"
import { TechStack } from "@/features/portfolio/components/v2/tech-stack"

export default function V2Page() {
  return (
    <div className="mx-auto max-w-3xl">
      <ProfileHeader />
      <SectionDivider />
      <About />
      <SectionDivider />
      <TechStack />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Experiences />
      <SectionDivider />
      <Education />
      <div className="h-20" />
    </div>
  )
}
