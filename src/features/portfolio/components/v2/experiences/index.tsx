import { EXPERIENCES } from "@/features/portfolio/data/experiences"

import { SectionDivider } from "../section-divider"
import { SectionPanel, SectionTitle } from "../section-panel"
import { SectionWrapper } from "../section-wrapper"
import { ExperienceItem } from "./experience-item"

export function Experiences() {
  return (
    <SectionWrapper>
      <SectionPanel id="experiences">
        <SectionTitle>Experiência</SectionTitle>

        <div>
          {EXPERIENCES.map((experience, index) => (
            <div key={experience.id}>
              <ExperienceItem experience={experience} />
              {index < EXPERIENCES.length - 1 && (
                <SectionDivider className="my-2" />
              )}
            </div>
          ))}
        </div>
      </SectionPanel>
    </SectionWrapper>
  )
}
