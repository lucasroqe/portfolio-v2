"use client"

import { motion, type Variants } from "motion/react"
import { useTheme } from "next-themes"
import StackIcon from "tech-stack-icons"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"

import { SectionPanel, SectionTitle } from "./section-panel"
import { itemVariants, listVariants, SectionWrapper } from "./section-wrapper"

function StackIconHoverable({
  name,
  title,
  href,
}: {
  name: string
  title: string
  href: string
}) {
  const { resolvedTheme } = useTheme()
  const iconVariant = (resolvedTheme ?? "dark") as "light" | "dark"

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={title}
            className="flex size-8 shrink-0 items-center justify-center"
          >
            <StackIcon
              name={name}
              variant={iconVariant}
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
