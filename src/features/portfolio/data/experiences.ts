import type { Experience } from "../types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "sps-group",
    companyName: "SPS Group",
    companyLogo: "/sps.png",
    companyWebsite: "https://www.linkedin.com/company/sps-group-br/",
    positions: [
      {
        id: "sps-analista",
        title: "Analista de Sustentação Jr",
        employmentPeriod: {
          start: "04.2024",
        },
        employmentType: "Tempo integral",
        icon: "code",
        description: `- Suporte técnico a usuários do SAP B1 via FreshDesk, telefone e acesso remoto.
- Correção, otimização e desenvolvimento de queries e transações em SQL Server e SAP HANA, com foco em dados financeiros, faturamento, contas a pagar/receber e conciliações.
- Manutenção, customização e criação de relatórios no Crystal Reports.
- Atuação na plataforma interna, realizando ajustes e implementações em componentes que utilizam JSON e consultas SQL.`,
        skills: ["SAP Business One", "SAP ERP", "SQL Server", "SAP HANA", "Crystal Reports", "JSON"],
        isExpanded: true,
      }
    ],
    isCurrentEmployer: true,
  },
  {
    id: "redt",
    companyName: "RedT Telecom",
    companyLogo: "/redt.png",
    companyWebsite: "#",
    positions: [
      {
        id: "redt-analista",
        title: "Analista de TI (Terceirizado)",
        employmentPeriod: {
          start: "05.2022",
          end: "08.2024",
        },
        employmentType: "Tempo integral",
        icon: "business",
        description: `- Suporte técnico remoto e presencial dos equipamentos de videoconferência e telefonia na Embraer S.A
- Conhecimentos técnicos em Windows e linha Office da Microsoft, aplicado em dispositivos de vídeo.
- Reconhecimento por parte da Embrar por todo o apoio realizado no ramo de suporte técnico.`,
        skills: ["Resolução de Problemas", "Trabalho em equipe", "Windows", "Microsoft Office"],
        isExpanded: false,
      }
    ],
    isCurrentEmployer: false,
  },
  {
    id: "net-jacarei",
    companyName: "Net Jacareí",
    companyLogo: "/netjacarei.png",
    companyWebsite: "#",
    positions: [
      {
        id: "net-jacarei-n2",
        title: "Analista de suporte técnico",
        employmentPeriod: {
          start: "07.2021",
          end: "05.2022",
        },
        employmentType: "Tempo integral",
        icon: "business",
        description: `- Suporte técnico N2;
- Contato ativo e receptivo com clientes de link empresarial e residencial via telefone, e-mail e WhatsApp.`,
        skills: ["Resolução de Problemas", "Suporte N2", "Atendimento ao Cliente"],
        isExpanded: false,
      },
      {
        id: "net-jacarei-n1",
        title: "Suporte técnico",
        employmentPeriod: {
          start: "01.2021",
          end: "06.2021",
        },
        employmentType: "Estágio",
        icon: "business",
        description: `- Suporte técnico N1;
- Contato ativo e receptivo via telefone.`,
        skills: ["Resolução de Problemas", "Suporte N1", "Atendimento Inicial"],
        isExpanded: false,
      }
    ],
    isCurrentEmployer: false,
  }
]
