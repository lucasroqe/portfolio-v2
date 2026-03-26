import { GithubIcon } from "lucide-react"
import Image from "next/image"
import React from "react"

import { Tag } from "@/components/ui/tag"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import type { Project } from "../../types/projects"

export function ProjectItem({
  className,
  project,
}: {
  className?: string
  project: Project
}) {
  return (
    <div
      className={cn(
        "group flex flex-col gap-2 p-2",
        "max-sm:screen-line-before max-sm:screen-line-after",
        "sm:nth-[2n+1]:screen-line-before sm:nth-[2n+1]:screen-line-after",
        className
      )}
    >
      {project.image && (
        <div className="relative select-none [&_img]:aspect-1200/630 [&_img]:rounded-xl border border-edge rounded-xl bg-card overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={630}
            quality={100}
            className="object-cover"
            unoptimized
          />

          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/10 ring-inset dark:ring-white/10" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-2">
        <h3 className="text-xl font-bold leading-snug tracking-tight text-balance">
          {project.title}
        </h3>

        <div className="text-sm text-foreground mt-1 mb-2">{project.period.start}</div>

        {project.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-4">
            {project.description}
          </p>
        )}

        {project.skills.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mt-auto mb-4">
            {project.skills.map((skill, index) => (
              <li key={index} className="flex">
                <Tag>{skill}</Tag>
              </li>
            ))}
          </ul>
        )}

        {project.link && (
          <Button variant="secondary" className="w-fit" asChild>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <GithubIcon className="mr-2" />
              Repositório
            </a>
          </Button>
        )}
      </div>
    </div>
  )
}
