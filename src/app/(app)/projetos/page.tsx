import { ProjectItem } from "@/features/portfolio/components/projects/project-item"
import { PROJECTS } from "@/features/portfolio/data/projects"

export const metadata = {
  title: "Projetos",
  description: "Meus projetos, ferramentas e criações.",
}

export default function ProjetosPage() {
  return (
    <div className="mx-auto md:max-w-3xl">
      <div className="flex flex-col gap-2 p-2 px-4 py-8">
        <h1 className="text-3xl font-bold tracking-tight">Projetos</h1>
        <p className="text-lg text-muted-foreground">
          Uma coleção de projetos em que trabalhei recentemente.
        </p>
      </div>

      <div className="relative py-4">
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-edge"></div>
          <div className="border-l border-edge"></div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  )
}
