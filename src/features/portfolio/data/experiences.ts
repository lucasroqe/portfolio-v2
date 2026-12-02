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
        description: `- Atuação no diagnóstico e resolução de incidentes de software no ecossistema SAP B1.
- Correção, otimização e desenvolvimento de consultas e procedures em SQL Server e SAP HANA, com foco em dados financeiros, faturamento, contas a pagar/receber e conciliações.
- Depuração e análise de código em C# (Add-ons SAP B1) e JavaScript (integrações), contribuindo na identificação e resolução de problemas em componentes internos.
- Atuação em plataforma interna, realizando ajustes e implementações em componentes que utilizam JSON e consultas SQL.
- Integração e consumo da SAP Service Layer via requisições HTTP (REST) para automação de processos e comunicação entre sistemas corporativos.
- Manutenção, customização e criação de relatórios no Crystal Reports.`,
        skills: ["SAP Business One", "ERP", "SQL Server", "HANA", "Crystal Reports", "REST API"],
        isExpanded: true,
      }
    ],
    isCurrentEmployer: true,
  },
  {
    id: "redt",
    companyName: "RedT Telecom",
    companyLogo: "/redt.png",
    positions: [
      {
        id: "redt-analista",
        title: "Analista de TI",
        employmentPeriod: {
          start: "05.2022",
          end: "08.2024",
        },
        employmentType: "Tempo integral",
        icon: "business",
        description: `- Suporte técnico remoto e presencial dos equipamentos de videoconferência e telefonia na Embraer S.A.
- Conhecimentos técnicos em Windows e linha Office da Microsoft, aplicado em dispositivos de vídeo interno da empresa.
- Diagnóstico, testes e resolução de chamados de suporte técnico, incidentes de segurança de rede ou ordens de serviço de instalação de software.
- Participação de reuniões com objetivo de resoluções de problemas emergenciais.`,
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
        description: `- Suporte técnico N2 para clientes de link empresarial e residencial via telefone, e-mail e WhatsApp.
- Configuração de ONUs (Modem) e diagnóstico de rede interna.
- Abertura de protocolos e ordens de serviço.
- Manutenção de planilhas e apoio às atividades de supervisão.`,
        skills: ["Resolução de Problemas", "Suporte N2", "Atendimento ao Cliente", "Redes", "Configuração de ONU"],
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
        description: `- Suporte técnico N1 via telefone com atendimento ativo e receptivo.
- Configuração de ONUs (Modem) e diagnóstico de rede interna.
- Abertura de protocolos e ordens de serviço e manutenção de planilhas.`,
        skills: ["Resolução de Problemas", "Suporte N1", "Atendimento ao Cliente", "Redes", "Configuração de ONU"],
        isExpanded: false,
      }
    ],
    isCurrentEmployer: false,
  }
]