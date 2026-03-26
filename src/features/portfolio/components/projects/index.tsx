import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"
import React from "react"

import { Button } from "@/components/ui/button"

import { PROJECTS } from "../../data/projects"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "../panel"
import { ProjectItem } from "./project-item"

export function Projects() {
  return (
    <Panel id="projetos">
      <PanelHeader>
        <PanelTitle>
          Projetos
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
        </PanelTitle>
      </PanelHeader>

      <div className="relative py-4">
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-edge"></div>
          <div className="border-l border-edge"></div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROJECTS.slice(0, 4).map((project) => (
            <ProjectItem key={project.id} className="" project={project} />
          ))}
        </div>
      </div>

      <div className="screen-line-before flex justify-center py-2">
        <Button className="px-3" variant="default" asChild>
          <Link href="/projetos">
            Projetos
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </Panel>
  )
}
