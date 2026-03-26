"use client"

import { useTheme } from "next-themes"
import { useEffect, useLayoutEffect, useState } from "react"
import StackIcon from "tech-stack-icons"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

type ThemedStackIconProps = {
  name: string
  className?: string
}

export function ThemedStackIcon({ name, className }: ThemedStackIconProps) {
  const { resolvedTheme } = useTheme()
  const [variant, setVariant] = useState<"light" | "dark">("light")

  useIsomorphicLayoutEffect(() => {
    setVariant(
      document.documentElement.classList.contains("dark") ? "light" : "dark"
    )
  }, [resolvedTheme])

  return <StackIcon name={name} variant={variant} className={className} />
}
