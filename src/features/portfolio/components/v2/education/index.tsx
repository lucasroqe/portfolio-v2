"use client"

import { motion, type Variants } from "motion/react"
import Image from "next/image"

import { Separator } from "@/components/ui/separator"

import { SectionPanel, SectionTitle } from "../section-panel"
import { itemVariants, listVariants, SectionWrapper } from "../section-wrapper"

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
            <motion.div
              key={index}
              variants={itemVariants as Variants}
              className="space-y-3 py-4"
            >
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

                <h3 className="text-lg leading-snug font-semibold">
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
