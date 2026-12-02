import type { Project } from "../types/projects"
export const PROJECTS: Project[] = [
  {
    id: "procon-chat",
    title: "ProconChat",
    period: { start: "2026" },
    link: "https://github.com/Steel-Hard/ProconChat_Jacarei",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Ollama"],
    description:
      "Chatbot para orientação ao consumidor via WhatsApp com painel web para gestão e agendamento de atendimentos presenciais no Procon de Jacareí, utilizando fluxos decisórios e apoio de LLM local.",
    image: "/procon-chat.jpg",
  },
  {
    id: "kicker-iq",
    title: "Kicker IQ",
    period: { start: "2026" },
    link: "https://github.com/Steel-Hard/Kicker_IQ",
    skills: ["Next.js", "TypeScript", "Recharts", "Tailwind CSS", "Machine Learning"],
    description:
      "Sistema inteligente para monitoramento e análise do desempenho físico de atletas de futebol, transformando dados históricos em informações para apoiar decisões técnicas e táticas.",
    image: "/kicker-iq-app.jpg",
  },
  {
    id: "vesta",
    title: "Vesta",
    period: { start: "2026" },
    link: "https://github.com/Steel-Hard/VESTA",
    skills: ["React Native", "Expo", "ESP32", "MQTT", "MongoDB"],
    description:
      "Sistema de detecção de quedas para idosos com dispositivo vestível ESP32 conectado a um app mobile, com envio automático de alertas via SMS para familiares e cuidadores.",
    image: "/vesta.png",
  },
  {
    id: "qlimate",
    title: "Qlimate",
    period: { start: "2025" },
    link: "https://github.com/storm-access-abp/qli-mate",
    skills: ["Next.js", "Prisma", "BetterAuth", "Shadcn UI", "MongoDB"],
    description:
      "Plataforma de monitoramento climático para comunidades ao redor do Lago de Furnas. Integra dados de estações meteorológicas estratégicas e emite alertas de segurança em tempo real.",
    image: "/qlimate.jpg",
  },
  {
    id: "spendo",
    title: "Spendo",
    period: { start: "2024" },
    link: "https://github.com/lucasroqe/spendo",
    skills: ["Next.js", "Typescript", "SQLite", "Prisma", "TailwindCSS", "Shadcn UI", "BetterAuth"],
    description:
      "Aplicação de gestão de gastos pessoais com categorização de despesas, acompanhamento de hábitos financeiros e visualização por gráficos intuitivos.",
    image: "/spendo.png",
  },
  {
    id: "nutrime",
    title: "NutriMe",
    period: { start: "2024" },
    link: "https://github.com/crewTech-ABP/NutriMe",
    skills: ["React", "Typescript", "Node.js", "Axios", "PostgreSQL", "TailwindCSS"],
    description:
      "Plataforma de acompanhamento nutricional onde usuários registram refeições, monitoram metas e contam com suporte de nutricionistas.",
    image: "/nutrime.png",
  },
  {
    id: "golden-hive-solutions",
    title: "Golden Hive Solutions",
    period: { start: "2024" },
    link: "https://github.com/lucasroqe/golden-hive",
    skills: ["Javascript", "HTML5", "CSS3", "PostgreSQL"],
    description:
      "Sistema web desenvolvido para apresentar e aplicar a metodologia ágil Scrum de forma didática e interativa.",
    image: "/golden-hive.jpg",
  },
  {
    id: "auth-form",
    title: "Auth Form",
    period: { start: "2024" },
    link: "#",
    skills: ["Next.js", "Typescript", "SQLite", "Prisma", "Auth.js", "Zod", "Shadcn UI"],
    description:
      "Template de autenticação completo com telas de login e registro, validação de formulários e pronto para uso em novos projetos.",
    image: "/auth-form.jpg",
  },
  {
    id: "taiz",
    title: "Taiz",
    period: { start: "2025" },
    link: "https://github.com/lucasroqe/taiz",
    skills: ["Next.js", "Typescript", "TailwindCSS", "Shadcn UI"],
    description:
      "CLI para criação de projetos Next.js com autenticação já configurada, incluindo telas de login e registro prontas para uso.",
    image: "/taiz.png",
  },
]