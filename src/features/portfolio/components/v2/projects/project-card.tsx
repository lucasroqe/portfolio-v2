"use client"

import { GithubIcon } from "lucide-react"
import { motion } from "motion/react"
import Image from "next/image"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"
import type { Project } from "@/features/portfolio/types/projects"

export function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="flex flex-col gap-2 rounded-xl p-2 transition-colors"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      style={{
        boxShadow: hovered
          ? "0 0 0 1px oklch(0.55 0.2 270 / 0.2), 0 8px 24px oklch(0.55 0.2 270 / 0.1)"
          : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {project.image && (
        <div className="relative overflow-hidden rounded-xl border border-edge bg-card select-none">
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={630}
            quality={100}
            className="w-full object-cover"
            unoptimized
          />
          {/* Bottom fade overlay — light mode uses from-white, dark uses from-zinc-950 */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent dark:from-zinc-950" />
          {/* Inset ring */}
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/10 ring-inset dark:ring-white/10" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-2">
        <h3 className="text-xl leading-snug font-bold tracking-tight text-balance">
          {project.title}
        </h3>

        <div className="mt-1 mb-2 text-sm text-muted-foreground">
          {project.period.start}
        </div>

        {project.description && (
          <p className="mb-4 line-clamp-4 text-sm text-muted-foreground">
            {project.description}
          </p>
        )}

        {project.skills.length > 0 && (
          <ul className="mt-auto mb-4 flex flex-wrap gap-1.5">
            {project.skills.map((skill, index) => (
              <li key={index} className="flex">
                <Tag
                  className="border"
                  style={{ borderColor: "oklch(0.55 0.2 270 / 0.3)" }}
                >
                  {skill}
                </Tag>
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
    </motion.div>
  )
}
