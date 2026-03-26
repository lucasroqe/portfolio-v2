import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "spendo",
    title: "Spendo",
    period: { start: "2025" },
    link: "https://github.com/lucasroqe/spendo",
    skills: ["Next.js", "Typescript", "SQLite", "Prisma", "TailwindCSS", "Shadcn UI", "BetterAuth"],
    description:
      "Desenvolvido para ajudar a gerenciar gastos pessoais. Com uma interface simples e amigável, permite o acompanhamento de despesas, categorização e visualização de hábitos financeiros por meio de gráficos intuitivos.",
    image: "/spendo.png",
  },
  {
    id: "qlimate",
    title: "Qlimate",
    period: { start: "2024" },
    link: "https://github.com/storm-access-abp/qli-mate",
    skills: ["Next.js", "Prisma", "BetterAuth", "Shadcn UI", "MongoDB"],
    description:
      "Plataforma inovadora projetada para promover a segurança e o bem-estar das comunidades ao redor do Lago de Furnas.",
    image: "/qlimate.jpg",
  },
  {
    id: "nutrime",
    title: "NutriMe",
    period: { start: "2024" },
    link: "https://github.com/crewTech-ABP/NutriMe",
    skills: ["React", "Typescript", "Node.js", "Axios", "PostgreSQL", "TailwindCSS"],
    description:
      "Gerenciamento de alimentação e nutrição, permitindo que os usuários registrem suas refeições, monitorem suas metas nutricionais e tenham acompanhamento de nutricionistas.",
    image: "/nutrime.png",
  },
  {
    id: "golden-hive-solutions",
    title: "Golden Hive Solutions",
    period: { start: "2024" },
    link: "https://github.com/lucasroqe/golden-hive",
    skills: ["Javascript", "HTML5", "CSS3", "PostgreSQL"],
    description: "Sistema web didático para apresentar a metodologia ágil Scrum.",
    image: "/golden-hive.jpg",
  },
  {
    id: "auth-form",
    title: "Auth Form",
    period: { start: "2024" },
    link: "#",
    skills: ["Next.js", "Typescript", "SQLite", "Prisma", "Auth.js", "Zod", "Shadcn UI"],
    description:
      "Formulário de autenticação com login/registro pronto para utilizar.",
    image: "/auth-form.jpg",
  },
  {
    id: "taiz",
    title: "Taiz",
    period: { start: "2025" },
    link: "https://github.com/lucasroqe/taiz",
    skills: ["Next.js", "Typescript", "TailwindCSS", "Shadcn UI"],
    description:
      "Projeto pessoal desenvolvido com foco em produtividade e boas práticas de desenvolvimento.",
    image: undefined,
  },
]
