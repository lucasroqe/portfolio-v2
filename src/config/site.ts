import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.APP_URL || "http://localhost:1408",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const GITHUB_USERNAME = "lucasroqe"
export const SOURCE_CODE_GITHUB_REPO = "lucasroqe/portfolio"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/lucasroqe/portfolio"

export const UTM_PARAMS = {
  utm_source: "portfolio",
}
