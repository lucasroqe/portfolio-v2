import { cn } from "@/lib/utils"

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-px w-full bg-linear-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-700",
        className
      )}
    />
  )
}
