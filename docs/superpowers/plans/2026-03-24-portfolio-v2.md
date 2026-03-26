# Portfolio V2 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a `/v2` route with the "Clean & Glow" visual identity — distinct from chanhdai.com — while reusing all existing data files and keeping the original `/` route untouched.

**Architecture:** New `(v2)` route group with its own minimal layout (no screen-line borders), V2-specific components under `src/features/portfolio/components/v2/`, and all existing data files reused verbatim. Framer Motion (already installed) drives scroll-triggered animations. Indigo accent color (oklch) applied via CSS `style` props to avoid Tailwind v4 arbitrary value syntax issues.

**Tech Stack:** Next.js 16 App Router, React 19, TailwindCSS v4, Framer Motion 12, tech-stack-icons 3.7.0, next-themes

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `src/app/(v2)/layout.tsx` | Create | Minimal layout wrapper — no screen-lines, no sticky header, includes Navbar only |
| `src/app/(v2)/v2/page.tsx` | Create | `/v2` page — assembles all V2 sections |
| `src/features/portfolio/components/v2/section-divider.tsx` | Create | 1px fading gradient line separator |
| `src/features/portfolio/components/v2/section-panel.tsx` | Create | Section shell without screen-lines |
| `src/features/portfolio/components/v2/section-wrapper.tsx` | Create | Framer Motion scroll-triggered fade-in wrapper |
| `src/features/portfolio/components/v2/profile-header.tsx` | Create | Avatar with radial glow + gradient ring + sans bio |
| `src/features/portfolio/components/v2/about.tsx` | Create | About section using SectionPanel + SectionWrapper |
| `src/features/portfolio/components/v2/tech-stack.tsx` | Create | Stack icons with hover variant swap + indigo glow |
| `src/features/portfolio/components/v2/projects/index.tsx` | Create | Projects grid with stagger animation |
| `src/features/portfolio/components/v2/projects/project-card.tsx` | Create | Project card with hover glow + image overlay |
| `src/features/portfolio/components/v2/experiences/index.tsx` | Create | Experiences list using SectionPanel + SectionWrapper |
| `src/features/portfolio/components/v2/experiences/experience-item.tsx` | Create | Experience item without screen-line-after |
| `src/features/portfolio/components/v2/education/index.tsx` | Create | Education list using SectionPanel + SectionWrapper |

**Reused without change:**
- `src/features/portfolio/data/` — all data files
- `src/features/portfolio/components/experiences/experience-position-item.tsx`
- `src/components/ui/` — all UI primitives (Tag, Button, Separator, Tooltip, etc.)
- `src/components/navbar.tsx` — Dock navigation
- `src/components/duck-follower-core.tsx`
- `src/components/markdown.tsx`
- `src/components/ui/typography.tsx` (ProseMono)

---

## Task 1: (v2) Route Group Layout

**Files:**
- Create: `src/app/(v2)/layout.tsx`

The root `src/app/layout.tsx` wraps everything with `<html>`, fonts, dark mode script, and `<Providers>`. The `(v2)/layout.tsx` only needs to provide the page chrome ABOVE the root layout — i.e., it replaces the role of `(app)/layout.tsx` without screen-line borders.

- [ ] **Step 1: Create the layout file**

```tsx
// src/app/(v2)/layout.tsx
// NOTE: Do NOT add DuckFollower here — root src/app/layout.tsx already renders it for all routes.
// NOTE: Do NOT add <html>/<body>/fonts/Providers — root layout handles those too.
import Navbar from "@/components/navbar"

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="max-w-screen overflow-x-hidden px-4">{children}</main>
      <Navbar />
    </>
  )
}
```

- [ ] **Step 2: Create the page placeholder**

```tsx
// src/app/(v2)/v2/page.tsx
export default function V2Page() {
  return (
    <div className="mx-auto max-w-3xl">
      <p className="py-20 text-center text-muted-foreground">V2 em construção</p>
    </div>
  )
}
```

- [ ] **Step 3: Start dev server and verify**

```bash
pnpm dev
```

Open `http://localhost:3000/v2`.
Expected:
- No sticky header with screen-line border at the top
- No SiteFooter
- Dock (Navbar) visible at the bottom
- Original `http://localhost:3000` still renders exactly as before

- [ ] **Step 4: Commit**

```bash
git add src/app/\(v2\)/layout.tsx src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add (v2) route group with minimal layout"
```

---

## Task 2: Infrastructure — SectionDivider, SectionPanel, SectionWrapper

**Files:**
- Create: `src/features/portfolio/components/v2/section-divider.tsx`
- Create: `src/features/portfolio/components/v2/section-panel.tsx`
- Create: `src/features/portfolio/components/v2/section-wrapper.tsx`

- [ ] **Step 1: Create SectionDivider**

A 1px horizontal line that fades to transparent at both edges — replaces the radial dot pattern.

```tsx
// src/features/portfolio/components/v2/section-divider.tsx
import { cn } from "@/lib/utils"

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("h-px w-full bg-linear-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-700", className)}
    />
  )
}
```

- [ ] **Step 2: Create SectionPanel**

Replaces `Panel` from `panel.tsx`. No `screen-line-before/after`, no `border-x border-edge`. Adds vertical padding and preserves `id` for anchor links.

```tsx
// src/features/portfolio/components/v2/section-panel.tsx
import { cn } from "@/lib/utils"

type SectionPanelProps = {
  id?: string
  className?: string
  children: React.ReactNode
}

export function SectionPanel({ id, className, children }: SectionPanelProps) {
  return (
    // scroll-mt-8 ensures sections aren't hidden under the Dock when navigating via anchor links
    <section id={id} className={cn("py-14 scroll-mt-8", className)}>
      {children}
    </section>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 text-4xl font-bold tracking-tight">{children}</h2>
  )
}

export function SectionTitleSup({ children }: { children: React.ReactNode }) {
  return (
    <sup className="ml-1 align-super text-sm font-normal text-muted-foreground">
      {children}
    </sup>
  )
}
```

- [ ] **Step 3: Create SectionWrapper**

Client component — wraps children in a Framer Motion div with scroll-triggered fade-in + slide-up.

```tsx
// src/features/portfolio/components/v2/section-wrapper.tsx
"use client"

import { motion } from "motion/react"

type SectionWrapperProps = {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function SectionWrapper({ children, className, delay = 0 }: SectionWrapperProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  )
}

export const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

export const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
}
```

- [ ] **Step 4: Verify imports resolve**

```bash
pnpm build 2>&1 | head -30
```

Expected: no TypeScript errors on the new files (may show other unrelated warnings). If errors appear, fix them before continuing.

- [ ] **Step 5: Commit**

```bash
git add src/features/portfolio/components/v2/
git commit -m "feat: add V2 infrastructure components (SectionPanel, SectionDivider, SectionWrapper)"
```

---

## Task 3: V2 Profile Header

**Files:**
- Create: `src/features/portfolio/components/v2/profile-header.tsx`

The key visual changes vs V1:
- Radial indigo glow behind avatar
- Gradient ring on avatar (indigo→violet)
- Bio subtitle in Geist Sans (no pixel font)
- GitHub social link below bio

- [ ] **Step 1: Create profile-header.tsx**

```tsx
// src/features/portfolio/components/v2/profile-header.tsx
import { GithubIcon } from "lucide-react"

import { USER } from "@/features/portfolio/data/user"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

import { SectionWrapper } from "./section-wrapper"

export function ProfileHeader() {
  // SOCIAL_LINKS shape: { icon, title, subtitle, href }
  // subtitle is the handle (e.g. "lucasroqe"), href is the URL
  const github = SOCIAL_LINKS.find((s) => s.title === "GitHub")

  return (
    <SectionWrapper>
      <div className="flex items-center gap-6 py-14">
        {/* Avatar with radial glow + gradient ring */}
        <div className="relative shrink-0">
          {/* Radial glow behind avatar — lighter in light mode */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 scale-150"
            style={{
              background:
                "radial-gradient(circle, oklch(0.55 0.2 270 / 0.15) 0%, transparent 70%)",
            }}
          />
          {/* Gradient ring wrapper */}
          <div
            className="rounded-full p-0.5"
            style={{
              background: "linear-gradient(135deg, oklch(0.55 0.2 270), oklch(0.65 0.2 300))",
            }}
          >
            <img
              className="size-28 rounded-full object-cover sm:size-36 select-none bg-background"
              alt={`${USER.displayName}'s avatar`}
              src={USER.avatar}
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Name + bio + social */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            {USER.displayName}
          </h1>
          <p className="text-sm text-muted-foreground">{USER.bio}</p>

          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="mt-2 flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-4" />
              <span>{github.subtitle}</span>
            </a>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
```

- [ ] **Step 2: Check SOCIAL_LINKS shape**

Read `src/features/portfolio/data/social-links.ts` to confirm the field names. If `platform` is named differently (e.g., `id`, `name`), adjust the `.find()` call in the component.

- [ ] **Step 3: Add ProfileHeader to v2/page.tsx**

```tsx
// src/app/(v2)/v2/page.tsx
import { ProfileHeader } from "@/features/portfolio/components/v2/profile-header"

export default function V2Page() {
  return (
    <div className="mx-auto max-w-3xl">
      <ProfileHeader />
    </div>
  )
}
```

- [ ] **Step 4: Visual verification at /v2**

Open `http://localhost:3000/v2`.
Expected:
- Avatar with soft indigo glow halo behind it
- Thin indigo→violet gradient ring around avatar
- Name in clean sans-serif (NOT pixel font)
- Small GitHub link below bio

- [ ] **Step 5: Toggle dark/light mode**

Expected in light mode: glow is softer/lighter, gradient ring still visible.

- [ ] **Step 6: Commit**

```bash
git add src/features/portfolio/components/v2/profile-header.tsx src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add V2 profile header with radial glow and gradient ring"
```

---

## Task 4: V2 About Section

**Files:**
- Create: `src/features/portfolio/components/v2/about.tsx`

- [ ] **Step 1: Create about.tsx**

```tsx
// src/features/portfolio/components/v2/about.tsx
import { Markdown } from "@/components/markdown"
import { ProseMono } from "@/components/ui/typography"
import { USER } from "@/features/portfolio/data/user"

import { SectionPanel, SectionTitle } from "./section-panel"
import { SectionWrapper } from "./section-wrapper"

export function About() {
  return (
    <SectionWrapper>
      <SectionPanel id="about">
        <SectionTitle>Sobre</SectionTitle>
        <ProseMono>
          <Markdown>{USER.about}</Markdown>
        </ProseMono>
      </SectionPanel>
    </SectionWrapper>
  )
}
```

- [ ] **Step 2: Add About + SectionDivider to page.tsx**

```tsx
// src/app/(v2)/v2/page.tsx
import { ProfileHeader } from "@/features/portfolio/components/v2/profile-header"
import { About } from "@/features/portfolio/components/v2/about"
import { SectionDivider } from "@/features/portfolio/components/v2/section-divider"

export default function V2Page() {
  return (
    <div className="mx-auto max-w-3xl">
      <ProfileHeader />
      <SectionDivider />
      <About />
    </div>
  )
}
```

- [ ] **Step 3: Visual verification**

Open `http://localhost:3000/v2`.
Expected:
- Fading gradient line between ProfileHeader and About
- About section title is `text-4xl font-bold`
- No border-x or screen-line borders on the About section
- Markdown content renders correctly

- [ ] **Step 4: Commit**

```bash
git add src/features/portfolio/components/v2/about.tsx src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add V2 About section with SectionPanel and SectionWrapper"
```

---

## Task 5: V2 Tech Stack

**Files:**
- Create: `src/features/portfolio/components/v2/tech-stack.tsx`

The hover effect: swap `variant` from `'auto'` to `'light'` (shows colored SVG) + add indigo `drop-shadow` filter. Requires `"use client"` for hover state.

- [ ] **Step 1: Create tech-stack.tsx**

```tsx
// src/features/portfolio/components/v2/tech-stack.tsx
"use client"

import { useState } from "react"
import StackIcon from "tech-stack-icons"
import { useTheme } from "next-themes"
import { useEffect, useLayoutEffect } from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"

import { SectionPanel, SectionTitle } from "./section-panel"
import { SectionWrapper, listVariants, itemVariants } from "./section-wrapper"
import { motion } from "motion/react"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

function StackIconHoverable({ name, title, href }: { name: string; title: string; href: string }) {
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
            <motion.li key={tech.key} className="flex" variants={itemVariants}>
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
```

- [ ] **Step 2: Add TechStack to page.tsx**

```tsx
// add after About in page.tsx
import { TechStack } from "@/features/portfolio/components/v2/tech-stack"

// in JSX:
<SectionDivider />
<TechStack />
```

- [ ] **Step 3: Visual verification**

Open `/v2`, scroll to Stack section.
Expected:
- Icons animate in with stagger (50ms between each)
- Hover any icon: switches to colored variant + soft indigo glow
- Light mode: icons switch to dark variant on hover

- [ ] **Step 4: Commit**

```bash
git add src/features/portfolio/components/v2/tech-stack.tsx src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add V2 TechStack with hover variant swap and indigo glow"
```

---

## Task 6: V2 Project Card + Projects Section

**Files:**
- Create: `src/features/portfolio/components/v2/projects/project-card.tsx`
- Create: `src/features/portfolio/components/v2/projects/index.tsx`

- [ ] **Step 1: Create project-card.tsx**

```tsx
// src/features/portfolio/components/v2/projects/project-card.tsx
"use client"

import { useState } from "react"
import { GithubIcon } from "lucide-react"
import Image from "next/image"
import { motion } from "motion/react"

import { Tag } from "@/components/ui/tag"
import { Button } from "@/components/ui/button"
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
        <div className="relative select-none overflow-hidden rounded-xl border border-edge bg-card">
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={630}
            quality={100}
            className="aspect-1200/630 w-full object-cover"
            unoptimized
          />
          {/* Bottom fade overlay — light mode uses from-white, dark uses from-zinc-950 */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent dark:from-zinc-950" />
          {/* Inset ring */}
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/10 ring-inset dark:ring-white/10" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-2">
        <h3 className="text-xl font-bold leading-snug tracking-tight text-balance">
          {project.title}
        </h3>

        <div className="mt-1 mb-2 text-sm text-muted-foreground">{project.period.start}</div>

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
```

- [ ] **Step 2: Create projects/index.tsx**

```tsx
// src/features/portfolio/components/v2/projects/index.tsx
import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { PROJECTS } from "@/features/portfolio/data/projects"

import { SectionPanel, SectionTitle, SectionTitleSup } from "../section-panel"
import { SectionWrapper, listVariants, itemVariants } from "../section-wrapper"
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
            <motion.div key={project.id} variants={itemVariants}>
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
```

- [ ] **Step 3: Add Projects to page.tsx**

```tsx
import { Projects } from "@/features/portfolio/components/v2/projects"

// in JSX after TechStack:
<SectionDivider />
<Projects />
```

- [ ] **Step 4: Visual verification**

Open `/v2`, scroll to Projetos.
Expected:
- 4 project cards in 2-column grid (desktop) / 1-column (mobile)
- Hover a card: subtle indigo glow shadow + very slight scale
- Image has bottom fade overlay
- Skill tags have faint indigo border
- Cards animate in with stagger on scroll

- [ ] **Step 5: Commit**

```bash
git add src/features/portfolio/components/v2/projects/ src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add V2 Projects section with glow cards and stagger animation"
```

---

## Task 7: V2 Experiences Section

**Files:**
- Create: `src/features/portfolio/components/v2/experiences/experience-item.tsx`
- Create: `src/features/portfolio/components/v2/experiences/index.tsx`

The V1 `ExperienceItem` uses `screen-line-after` on each item — remove it. Reuse `ExperiencePositionItem` from V1 directly (it has no screen-lines).

- [ ] **Step 1: Create experience-item.tsx**

```tsx
// src/features/portfolio/components/v2/experiences/experience-item.tsx
import Image from "next/image"

import { UTM_PARAMS } from "@/config/site"
import { addQueryParams } from "@/utils/url"
import { ExperiencePositionItem } from "@/features/portfolio/components/experiences/experience-position-item"
import type { Experience } from "@/features/portfolio/types/experiences"

export function ExperienceItem({ experience }: { experience: Experience }) {
  return (
    <div className="space-y-4 py-4">
      <div className="flex items-center gap-3">
        <div className="flex size-6 shrink-0 items-center justify-center select-none">
          {experience.companyLogo ? (
            <Image
              src={experience.companyLogo}
              alt={`${experience.companyName} logo`}
              width={24}
              height={24}
              quality={100}
              className="size-6 rounded-full object-cover"
              unoptimized
              aria-hidden
            />
          ) : (
            <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          )}
        </div>

        <h3 className="text-lg font-semibold leading-snug">
          {experience.companyWebsite ? (
            <a
              className="underline-offset-4 hover:underline"
              href={addQueryParams(experience.companyWebsite, UTM_PARAMS)}
              target="_blank"
              rel="noopener"
            >
              {experience.companyName}
            </a>
          ) : (
            experience.companyName
          )}
        </h3>

        {experience.isCurrentEmployer && (
          <span className="relative flex items-center justify-center">
            <span className="absolute inline-flex size-3 animate-ping rounded-full bg-info opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-info" />
            <span className="sr-only">Current Employer</span>
          </span>
        )}
      </div>

      <div className="relative space-y-4 before:absolute before:left-3 before:h-full before:w-px before:bg-border">
        {experience.positions.map((position) => (
          <ExperiencePositionItem key={position.id} position={position} />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create experiences/index.tsx**

```tsx
// src/features/portfolio/components/v2/experiences/index.tsx
import { motion } from "motion/react"

import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionDivider } from "../section-divider"
import { SectionPanel, SectionTitle } from "../section-panel"
import { SectionWrapper, listVariants, itemVariants } from "../section-wrapper"
import { ExperienceItem } from "./experience-item"

export function Experiences() {
  return (
    <SectionWrapper>
      <SectionPanel id="experiences">
        <SectionTitle>Experiência</SectionTitle>

        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {EXPERIENCES.map((experience, index) => (
            <motion.div key={experience.id} variants={itemVariants}>
              <ExperienceItem experience={experience} />
              {index < EXPERIENCES.length - 1 && <SectionDivider className="my-2" />}
            </motion.div>
          ))}
        </motion.div>
      </SectionPanel>
    </SectionWrapper>
  )
}
```

- [ ] **Step 3: Check EXPERIENCES data file**

Read `src/features/portfolio/data/experiences.ts` to confirm the export name is `EXPERIENCES` and that `experience.id` exists. Adjust if different.

- [ ] **Step 4: Add Experiences to page.tsx**

```tsx
import { Experiences } from "@/features/portfolio/components/v2/experiences"

// in JSX after Projects:
<SectionDivider />
<Experiences />
```

- [ ] **Step 5: Visual verification**

Open `/v2`, scroll to Experiência.
Expected:
- Company logos + names render correctly
- Blue pulse on current employer
- Collapsible position items work (expand/collapse)
- No `screen-line-after` on each experience item
- Fading divider between companies

- [ ] **Step 6: Commit**

```bash
git add src/features/portfolio/components/v2/experiences/ src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add V2 Experiences section without screen-line artifacts"
```

---

## Task 8: V2 Education Section

**Files:**
- Create: `src/features/portfolio/components/v2/education/index.tsx`

The V1 education data is hardcoded inside the component. Copy it as-is — no separate data file needed.

- [ ] **Step 1: Create education/index.tsx**

```tsx
// src/features/portfolio/components/v2/education/index.tsx
import Image from "next/image"
import { motion } from "motion/react"

import { Separator } from "@/components/ui/separator"

import { SectionPanel, SectionTitle } from "../section-panel"
import { SectionWrapper, listVariants, itemVariants } from "../section-wrapper"

type EducationEntry = {
  institution: string
  logo: string
  period: string
  degree: string
}

const EDUCATION: EducationEntry[] = [
  {
    institution: "Fatec - Jacareí",
    logo: "/fatec.jpg",
    period: "01/2024 – 12/2026",
    degree: "Tecnólogo em Desenvolvimento de Software Multiplataforma",
  },
  {
    institution: "Etec Cônego José Bento",
    logo: "/etec.jpg",
    period: "01/2020 – 06/2021",
    degree: "Técnico em Redes de Computadores",
  },
  {
    institution: "Etec Cônego José Bento",
    logo: "/etec.jpg",
    period: "01/2016 – 12/2018",
    degree: "Técnico em Administração integrado ao Ensino Médio",
  },
]

export function Education() {
  return (
    <SectionWrapper>
      <SectionPanel id="education">
        <SectionTitle>Formação</SectionTitle>

        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {EDUCATION.map((entry, index) => (
            <motion.div key={index} variants={itemVariants} className="space-y-3 py-4">
              <div className="flex items-center gap-3">
                <div className="flex size-6 shrink-0 items-center justify-center select-none">
                  <Image
                    src={entry.logo}
                    alt={`${entry.institution} logo`}
                    width={24}
                    height={24}
                    quality={100}
                    className="size-6 rounded-full object-cover"
                    unoptimized
                    aria-hidden
                  />
                </div>

                <h3 className="text-lg font-semibold leading-snug">
                  {entry.institution}
                </h3>
              </div>

              <div className="flex items-center gap-2 pl-9 text-sm text-muted-foreground">
                <span>{entry.degree}</span>
                <Separator
                  className="data-[orientation=vertical]:h-4"
                  orientation="vertical"
                />
                <span className="shrink-0">{entry.period}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </SectionPanel>
    </SectionWrapper>
  )
}
```

- [ ] **Step 2: Add Education to page.tsx**

```tsx
import { Education } from "@/features/portfolio/components/v2/education"

// in JSX after Experiences:
<SectionDivider />
<Education />
```

- [ ] **Step 3: Visual verification**

Open `/v2`, scroll to Formação.
Expected:
- Institution logos + names render
- Degree and period separated by vertical line
- Items animate in with stagger

- [ ] **Step 4: Commit**

```bash
git add src/features/portfolio/components/v2/education/ src/app/\(v2\)/v2/page.tsx
git commit -m "feat: add V2 Education section"
```

---

## Task 9: Final Page Assembly + Verification

**Files:**
- Modify: `src/app/(v2)/v2/page.tsx` — finalize all imports and layout

- [ ] **Step 1: Write final page.tsx**

```tsx
// src/app/(v2)/v2/page.tsx
import { About } from "@/features/portfolio/components/v2/about"
import { Education } from "@/features/portfolio/components/v2/education"
import { Experiences } from "@/features/portfolio/components/v2/experiences"
import { ProfileHeader } from "@/features/portfolio/components/v2/profile-header"
import { Projects } from "@/features/portfolio/components/v2/projects"
import { SectionDivider } from "@/features/portfolio/components/v2/section-divider"
import { TechStack } from "@/features/portfolio/components/v2/tech-stack"

export default function V2Page() {
  return (
    <div className="mx-auto max-w-3xl">
      <ProfileHeader />
      <SectionDivider />
      <About />
      <SectionDivider />
      <TechStack />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Experiences />
      <SectionDivider />
      <Education />
      <div className="h-20" />
    </div>
  )
}
```

- [ ] **Step 2: Run full build to catch type errors**

```bash
pnpm build
```

Expected: build succeeds with no errors. Fix any TypeScript errors before continuing.

- [ ] **Step 3: Full end-to-end visual checklist**

Open `http://localhost:3000/v2` and verify each item:

- [ ] No screen-line borders anywhere on the page
- [ ] Avatar has radial indigo glow behind it
- [ ] Avatar ring has indigo→violet gradient
- [ ] Bio subtitle is in regular sans-serif (not pixel font)
- [ ] Section titles are noticeably larger than original
- [ ] Fading gradient lines separate sections
- [ ] Hover a stack icon → switches to colored variant + glow
- [ ] Scroll down → each section fades in + slides up
- [ ] Stack icons stagger in
- [ ] Project cards have glow shadow on hover
- [ ] Skill tags have faint indigo border
- [ ] Experiences collapsible items work
- [ ] Dock (bottom navigation) shows
- [ ] Click `#about` anchor in Dock → scrolls to About section

- [ ] **Step 4: Test light mode**

Toggle to light mode:
- [ ] Background is white
- [ ] Glow behind avatar is lighter (indigo-100)
- [ ] Section dividers use lighter zinc-200 midpoint
- [ ] Image overlay uses white base color (from-white)
- [ ] Stack icon hover glow still visible

- [ ] **Step 5: Test mobile (resize to 375px)**

- [ ] Single-column layout holds
- [ ] No horizontal overflow
- [ ] Dock visible at bottom
- [ ] Avatar and profile header look good

- [ ] **Step 6: Verify original route is untouched**

Open `http://localhost:3000`.
Expected: exactly as before — screen-line header, retro grid separators, pixel font on bio.

- [ ] **Step 7: Final commit**

```bash
git add src/app/\(v2\)/v2/page.tsx
git commit -m "feat: complete V2 portfolio page assembly and verified"
```

---

## Notes for Implementer

1. **`lang="pt-BR"`** is set in the root `src/app/layout.tsx` which wraps all routes — the `(v2)/layout.tsx` does not need to set it again.

2. **Dock Home link** navigates to `/` from `/v2` — this is intentional per the spec constraints (original route must not be modified). The `#about` anchor link will scroll correctly if section IDs are preserved.

3. **`motion/react`** is the correct import path for Framer Motion 12 (not `framer-motion`). The codebase already uses this — see existing components.

4. **`TooltipTrigger` in tech-stack.tsx** must use the `render=` prop pattern (Base UI), NOT `asChild` (Radix pattern used in `navbar.tsx`). These are two different Tooltip implementations. V2 tech-stack uses `@/components/base/ui/tooltip`, exactly like V1's `tech-stack.tsx`.

4. **`bg-linear-to-t`** is the Tailwind v4 syntax (not `bg-gradient-to-t`). Use it for image overlays.

5. **Tooltip imports** — the project uses `@/components/base/ui/tooltip` (not `@/components/ui/tooltip`). Check existing `tech-stack.tsx` in V1 for the exact import path.

6. **`addQueryParams`** utility is at `@/utils/url` — verify this path exists before using it in experience-item.tsx. If not, use a direct href without UTM params.
