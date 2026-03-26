import { GithubIcon } from "lucide-react"

import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import { SectionWrapper } from "./section-wrapper"

export function ProfileHeader() {
  // SOCIAL_LINKS shape: { icon, title, subtitle, href }
  // subtitle is the handle (e.g. "lucasroqe"), href is the URL
  const github = SOCIAL_LINKS.find((s) => s.title === "GitHub")

  return (
    <SectionWrapper>
      <div className="flex items-center gap-6 py-14">
        {/* Avatar with radial glow + gradient ring */}
        <div className="relative shrink-0">
          <img
            className="size-28 rounded-full bg-background object-cover select-none sm:size-36"
            alt={`${USER.displayName}'s avatar`}
            src={USER.avatar}
            fetchPriority="high"
          />
        </div>

        {/* Name + bio + social */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            {USER.displayName}
          </h1>
          <p className="text-sm text-muted-foreground">{USER.bio}</p>

          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="mt-2 flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-4" />
              <span>{github.subtitle}</span>
            </a>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
