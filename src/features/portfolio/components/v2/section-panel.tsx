import { cn } from "@/lib/utils"

type SectionPanelProps = {
  id?: string
  className?: string
  children: React.ReactNode
}

export function SectionPanel({ id, className, children }: SectionPanelProps) {
  return (
    // scroll-mt-8 ensures sections aren't hidden under the Dock when navigating via anchor links
    <section id={id} className={cn("scroll-mt-8 py-14", className)}>
      {children}
    </section>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-4xl font-bold tracking-tight">{children}</h2>
}

export function SectionTitleSup({ children }: { children: React.ReactNode }) {
  return (
    <sup className="ml-1 align-super text-sm font-normal text-muted-foreground">
      {children}
    </sup>
  )
}
