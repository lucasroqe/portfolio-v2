export type ExperiencePositionIcon =
  /** Icon key used to render the position category in the UI. */
  "code" | "design" | "education" | "business" | "idea"

export type ExperiencePosition = {
  id: string
  title: string
  employmentPeriod: {
    start: string
    end?: string
  }
  employmentType?: string
  description?: string
  icon?: ExperiencePositionIcon
  skills?: string[]
  isExpanded?: boolean
}

export type Experience = {
  id: string
  companyName: string
  companyLogo?: string
  companyWebsite?: string
  positions: ExperiencePosition[]
  isCurrentEmployer?: boolean
}
