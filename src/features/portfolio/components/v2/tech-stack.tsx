"use client"

import { motion, type Variants } from "motion/react"
import { useTheme } from "next-themes"
import { useEffect, useLayoutEffect, useState } from "react"
import StackIcon from "tech-stack-icons"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"

import { SectionPanel, SectionTitle } from "./section-panel"
import { itemVariants, listVariants, SectionWrapper } from "./section-wrapper"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

function StackIconHoverable({
  name,
  title,
  href,
}: {
  name: string
  title: string
  href: string
}) {
  const [hovered, setHovered] = useState(false)
  const { resolvedTheme } = useTheme()
  const [baseVariant, setBaseVariant] = useState<"light" | "dark">("light")

  useIsomorphicLayoutEffect(() => {
    setBaseVariant(
      document.documentElement.classList.contains("dark") ? "light" : "dark"
    )
  }, [resolvedTheme])

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={title}
            className="flex size-8 shrink-0 items-center justify-center transition-all duration-200"
            style={{
              filter: hovered
                ? "drop-shadow(0 0 6px oklch(0.55 0.2 270 / 0.5))"
                : "none",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <StackIcon
              name={name}
              variant={hovered ? "light" : baseVariant}
              className="size-8"
            />
          </a>
        }
      />
      <TooltipContent>
        <p>{title}</p>
      </TooltipContent>
    </Tooltip>
  )
}

export function TechStack() {
  return (
    <SectionWrapper>
      <SectionPanel id="stack">
        <SectionTitle>Stack</SectionTitle>
        <motion.ul
          className="flex flex-wrap gap-4 select-none"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TECH_STACK.map((tech) => (
            <motion.li
              key={tech.key}
              className="flex"
              variants={itemVariants as Variants}
            >
              <StackIconHoverable
                name={tech.key}
                title={tech.title}
                href={tech.href}
              />
            </motion.li>
          ))}
        </motion.ul>
      </SectionPanel>
    </SectionWrapper>
  )
}
