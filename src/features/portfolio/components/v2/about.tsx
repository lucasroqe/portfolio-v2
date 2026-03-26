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
