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
    systemNotes: [
      {
        label: "API surface",
        detail:
          "REST endpoints grouped by tasks, lists, and team workspaces, with controllers separated from service and persistence logic.",
      },
      {
        label: "Security model",
        detail:
          "Spring Security with classic credentials and OAuth2, HttpOnly cookies, and authorization around shared team resources.",
      },
      {
        label: "Data & delivery",
        detail:
          "Relational schema for users, teams, tasks, and lists; Docker-based tooling for local and deployment workflows.",
      },
    ],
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
    systemNotes: [
      {
        label: "Provider abstraction",
        detail:
          "A FastAPI layer normalizes OpenAI, Anthropic, Gemini, and Ollama behind a consistent request model.",
      },
      {
        label: "Runtime control",
        detail:
          "Per-request parameters, side-by-side execution, and persistent conversations without coupling provider logic to the UI.",
      },
      {
        label: "AI operations",
        detail:
          "Centralized provider configuration and a clean boundary between model orchestration and the comparison interface.",
      },
    ],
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
    systemNotes: [
      {
        label: "Content model",
        detail:
          "Data-driven projects, markdown case studies, and route-level SEO metadata.",
      },
      {
        label: "Frontend system",
        detail:
          "Tailwind v4 tokens, shadcn/ui primitives, and accessible theme-aware components.",
      },
      {
        label: "Delivery",
        detail:
          "Static-first React SPA with lazy routes, responsive PDF rendering, and automated production builds.",
      },
    ],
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
    systemNotes: [
      {
        label: "Core fundamentals",
        detail:
          "Algorithms, data structures, databases, networks, and systems programming.",
      },
      {
        label: "Language range",
        detail: "Java, C, Python, and SQL applied across academic projects.",
      },
      {
        label: "Backend base",
        detail:
          "The theory and implementation habits behind the production backend work.",
      },
    ],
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
    systemNotes: [
      {
        label: "Automation",
        detail:
          "Python pipeline around Codee analysis, report generation, and CI notifications.",
      },
      {
        label: "Reporting",
        detail: "Readable HTML summaries instead of raw analyzer output.",
      },
      {
        label: "Delivery",
        detail:
          "Rapid execution under hackathon constraints with a working end-to-end flow.",
      },
    ],
    ghLink: "https://github.com/fiopans1/HACKUDC2024-CODEE",
    demoLink: "https://fiopans1.github.io/HACKUDC2024-CODEE",
    detailMarkdown: hackudcMarkdown,
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
