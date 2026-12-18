export type Project = {
  id: string;
  title: string;
  category: "Frontend" | "Backend" | "Full Stack";
  description: string;
  stack: string[];
  repositoryUrl: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    id: "task-manager-api",
    title: "Task Manager API",
    category: "Backend",
    description:
      "API REST per la gestione delle attività, con registrazione e login tramite JWT, operazioni CRUD e caricamento di immagini associate ai task.",
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Multer",
    ],
    repositoryUrl: "https://github.com/Peppino89/TaskManager",
  },
  {
    id: "angular-projects",
    title: "Angular Projects",
    category: "Frontend",
    description:
      "Raccolta di applicazioni per gestire attività, spese personali, note e watchlist. Include versioni con Angular Signals e salvataggio dei dati nel browser.",
    stack: [
      "Angular",
      "TypeScript",
      "Signals",
      "HTML",
      "CSS",
      "Local Storage",
    ],
    repositoryUrl: "https://github.com/Peppino89/Angular19-Projects",
  },
];