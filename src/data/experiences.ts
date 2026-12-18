export type Experience = {
    id: string;
    role: string;
    company: string;
    period: string;
    description: string;
    current?: boolean;
    stack: string[];
};


export const experiences: Experience[] = [

   {
  id: "matrix-accenture-attuale",
  role: "Frontend Developer",
  company: "Matrix Consulting presso Accenture",
  period: "Settembre 2026 – in corso",
  current: true,
  description:
    "Ruolo in ambito sviluppo frontend su un progetto enterprise basato su Next.js, React e TypeScript.",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Material UI",
  ],
    },
{
    id: "considera",
    role: "Full Stack Developer",
    company: "Considera Srl",
    period: "2026",
    description:
      "Sviluppo di interfacce web con React, Next.js e TypeScript, integrazione con servizi backend e database PostgreSQL.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
    ],
  },
  {
    id: "accenture-aem",
    role: "Frontend Developer",
    company: "Accenture tramite Matrix Consulting",
    period: "2024 – 2025",
    description:
      "Sviluppo di componenti AEM con HTL e interfacce responsive con React, JavaScript, HTML e CSS. Integrazione con API e manutenzione evolutiva in team Agile.",
    stack: [
      "AEM",
      "HTL",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    id: "capgemini-integration",
    role: "Integration Specialist",
    company: "Capgemini tramite Hictec Srl",
    period: "2021 – 2023",
    description:
      "Sviluppo e manutenzione di API REST/SOAP e flussi di integrazione con WSO2. Analisi dei log, troubleshooting e supporto a piccoli sviluppi backend con Spring Boot.",
    stack: [
      "WSO2",
      "REST API",
      "SOAP",
      "Spring Boot",
      "Postman",
    ],
  },
];




