import hackaton from "../assets/projects/1622214050531.png";
import hackatonWebp from "../assets/projects/1622214050531.webp";
import practicasCarrera from "../assets/projects/practicas-carreras.png";
import practicasCarreraWebp from "../assets/projects/practicas-carreras.webp";
import portfolioFiopans1 from "../assets/projects/portfolio-fiopans1.png";
import portfolioFiopans1Webp from "../assets/projects/portfolio-fiopans1.webp";
import taskManager from "../assets/projects/task-manager.png";
import taskManagerWebp from "../assets/projects/task-manager.webp";
import hackudcMarkdown from "../content/projects/hackudc.md?raw";
import portfolioMarkdown from "../content/projects/portfolio.md?raw";
import taskManagerMarkdown from "../content/projects/task-manager.md?raw";
import universityMarkdown from "../content/projects/university-projects.md?raw";
import sandboxAI from "../assets/projects/sandbox-ai.png";
import sandboxAIWebp from "../assets/projects/sandbox-ai.webp";
import sandboxAIMarkdown from "../content/projects/sandbox-ai.md?raw";

export const projects = [
  {
    slug: "task-manager",
    year: "2025",
    imgPath: taskManager,
    imgWebp: taskManagerWebp,
    title: "Task Manager",
    subtitle: "Spring Boot REST API + React client",
    tags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "MySQL",
      "React",
      "Docker",
    ],
    description:
      "Backend-first task and team management platform with a Spring Boot REST API, Spring Security authentication, relational data, and a focused React client.",
    highlight:
      "It shows my core combination: Java backend architecture, security, and data, with a React frontend that stays deliberate and practical.",
    ghLink: "https://github.com/fiopans1/task-manager",
    demoLink: "https://taskmanager.fiopans1.com",
    detailMarkdown: taskManagerMarkdown,
  },
  {
    slug: "sandbox-ai",
    year: "2025",
    imgPath: sandboxAI,
    imgWebp: sandboxAIWebp,
    title: "Sandbox AI",
    subtitle: "Multi-LLM backend + comparison UI",
    tags: [
      "Python",
      "FastAPI",
      "LLM APIs",
      "LangChain",
      "React",
      "Docker",
    ],
    description:
      "Multi-provider LLM workspace with a FastAPI backend, provider abstraction, real-time configuration, and a focused comparison interface.",
    highlight:
      "It demonstrates advanced AI integration, clean provider abstraction, and the backend/API design needed to make multiple LLMs usable in one product.",
    ghLink: "https://github.com/fiopans1/sandbox-ai",
    detailMarkdown: sandboxAIMarkdown,
  },
  {
    slug: "portfolio-fiopans1",
    year: "2025",
    imgPath: portfolioFiopans1,
    imgWebp: portfolioFiopans1Webp,
    title: "Portfolio fiopans1",
    subtitle: "Personal React SPA",
    tags: ["React", "Vite", "Tailwind CSS", "shadcn/ui", "JavaScript"],
    description:
      "Personal site rebuilt around Tailwind CSS v4 and shadcn/ui, with light/dark themes, accessible interactions, and a maintainable React structure.",
    highlight:
      "It shows the frontend side of my range: design systems, accessibility, and a clean React structure without losing the backend-first focus.",
    ghLink: "https://github.com/fiopans1/portfolio-fiopans1",
    demoLink: "https://fiopans1.com",
    detailMarkdown: portfolioMarkdown,
  },
  {
    slug: "university-projects",
    year: "2024",
    imgPath: practicasCarrera,
    imgWebp: practicasCarreraWebp,
    title: "University Projects",
    subtitle: "Algorithms, systems, and data structures",
    tags: ["Java", "C", "Python", "Algorithms", "Databases"],
    description:
      "A broad collection of academic builds covering algorithms, systems, databases, networking, AI, and the foundations behind backend engineering.",
    highlight:
      "It demonstrates the technical base under my backend work: data structures, databases, low-level systems, and disciplined problem solving.",
    ghLink: "https://github.com/fiopans1/practicas_carrera",
    detailMarkdown: universityMarkdown,
  },
  {
    slug: "hackudc-codee",
    year: "2024",
    imgPath: hackaton,
    imgWebp: hackatonWebp,
    title: "HackUDC 2024",
    subtitle: "Code analysis and reporting tool",
    tags: ["Python", "GitHub Actions", "HTML", "JavaScript", "CSS"],
    description:
      "Hackathon automation project for code analysis, reporting, CI, and notifications, built with a strong delivery mindset.",
    highlight:
      "It shows rapid execution under pressure, automation-first thinking, and a pragmatic approach to developer tooling.",
    ghLink: "https://github.com/fiopans1/HACKUDC2024-CODEE",
    demoLink: "https://fiopans1.github.io/HACKUDC2024-CODEE",
    detailMarkdown: hackudcMarkdown,
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
