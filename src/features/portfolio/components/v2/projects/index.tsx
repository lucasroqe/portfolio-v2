"use client"

import { ArrowRightIcon } from "lucide-react"
import { motion, type Variants } from "motion/react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { PROJECTS } from "@/features/portfolio/data/projects"

import { SectionPanel, SectionTitle, SectionTitleSup } from "../section-panel"
import { itemVariants, listVariants, SectionWrapper } from "../section-wrapper"
import { ProjectCard } from "./project-card"

export function Projects() {
  return (
    <SectionWrapper>
      <SectionPanel id="projects">
        <SectionTitle>
          Projetos
          <SectionTitleSup>({PROJECTS.length})</SectionTitleSup>
        </SectionTitle>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {PROJECTS.slice(0, 4).map((project) => (
            <motion.div key={project.id} variants={itemVariants as Variants} className="h-full">
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-6 flex justify-center">
          <Button variant="default" asChild>
            <Link href="/projetos">
              Projetos
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </SectionPanel>
    </SectionWrapper>
  )
}
