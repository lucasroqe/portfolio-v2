import type { ProfilePage as PageSchema, WithContext } from "schema-dts"

import { About } from "@/features/portfolio/components/about"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { USER } from "@/features/portfolio/data/user"
import { cn } from "@/lib/utils"

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto md:max-w-3xl overflow-x-clip *:[[id]]:scroll-mt-22">
        <ProfileHeader />
        <Separator />

        <About />


        <Separator />

        {/* <div className="flex h-4 w-full border-x border-edge" /> */}

        <TechStack />
        <Separator />

        <Projects />
        <Separator />

        <Experiences />
        <Separator />

        <Education />
        <Separator />
      </div>
    </>
  )
}

function getPageJsonLd(): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateModified: new Date().toISOString(),
    mainEntity: {
      "@type": "Person",
      name: USER.displayName,
      identifier: USER.username,
      image: USER.avatar,
    },
  }
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-8 w-full border-x border-edge",
        "bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-edge)_70%,transparent)_1px,transparent_1px)] bg-size-[10px_10px] bg-position-[5px_50%]",
        className
      )}
    />
  )
}
