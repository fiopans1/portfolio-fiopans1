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
import fTerminal from "../assets/projects/f-terminal.png";
import fTerminalWebp from "../assets/projects/f-terminal.webp";
import fTerminalMarkdown from "../content/projects/f-terminal.md?raw";

export const projects = [
  {
    slug: "f-terminal",
    year: "2026",
    imgPath: fTerminal,
    imgWebp: fTerminalWebp,
    title: "F-Terminal",
    subtitle: "Native GPU terminal for Git and agent workflows",
    tags: [
      "Rust",
      "wgpu",
      "PTY",
      "Git",
      "Code Review",
      "Agent Mode",
      "macOS",
      "Linux",
      "Windows",
    ],
    description:
      "A native, cross-platform terminal written in Rust with a real PTY, GPU rendering, splits, a file explorer, Git manager, code review, and agent supervision.",
    highlight:
      "It is the lowest-level project here: a real PTY, a VT parser, GPU rendering, and native workflows for Git and coding agents.",
    systemNotes: [
      {
        label: "Terminal core",
        detail:
          "Real PTY and VT parser, shell profiles, split panes, scrollback search, and autocomplete.",
      },
      {
        label: "Native rendering",
        detail:
          "Rust + wgpu + glyphon + cosmic-text; no Electron or web runtime.",
      },
      {
        label: "Git & agents",
        detail:
          "Per-terminal Git footer, code review window, Git manager, and supervision of Claude Code, Codex, OpenCode, and Junie.",
      },
    ],
    ghLink: "https://github.com/fiopans1/F-Terminal",
    detailMarkdown: fTerminalMarkdown,
  },
  {
    slug: "task-manager",
    year: "2026",
    imgPath: taskManager,
    imgWebp: taskManagerWebp,
    title: "Task Manager",
    subtitle: "Self-hosted task and team platform",
    tags: [
      "Java 27",
      "Spring Boot 4.2",
      "Spring Security",
      "Spring Data JPA",
      "SQLite",
      "React 19",
      "Tailwind CSS",
      "Docker",
    ],
    description:
      "A self-hosted workspace for tasks, lists, calendar, teams, and time tracking, with session/JWT security and OAuth2 login.",
    highlight:
      "It is the closest thing here to my day job: Spring Security, a real backend, and a React workspace that has to stay honest about state.",
    systemNotes: [
      {
        label: "Security model",
        detail:
          "HttpOnly session cookies, signed JWT access and refresh tokens, CSRF protection, OAuth2 providers, and idle-session handling.",
      },
      {
        label: "Backend & data",
        detail:
          "Spring Boot 4.2, Spring Data JPA, SQLite, paginated search, team workspaces, and feature flags.",
      },
      {
        label: "Delivery",
        detail:
          "React 19, Vite, Tailwind and shadcn/Radix, Redux Toolkit, Caddy packaging, and multi-arch Docker builds.",
      },
    ],
    ghLink: "https://github.com/fiopans1/task-manager",
    demoLink: "https://taskmanager.fiopans1.com",
    detailMarkdown: taskManagerMarkdown,
  },
  {
    slug: "sandbox-ai",
    year: "2026",
    imgPath: sandboxAI,
    imgWebp: sandboxAIWebp,
    title: "Sandbox AI",
    subtitle: "Multi-provider LLM workspace",
    tags: [
      "FastAPI",
      "Python",
      "SQLite",
      "LangChain",
      "React 19",
      "SSE",
    ],
    description:
      "A FastAPI + React workspace for chatting with OpenAI, Anthropic, and Google AI Studio models, with streamed responses and per-user settings.",
    highlight:
      "It is where I put several providers behind one backend contract and kept the model differences visible to the user.",
    systemNotes: [
      {
        label: "Provider abstraction",
        detail:
          "One FastAPI contract for OpenAI, Anthropic, and Google AI Studio, with per-user model and provider settings.",
      },
      {
        label: "Security & data",
        detail:
          "HttpOnly session cookies, CSRF protection, encrypted per-user API keys, and SQLite conversation history.",
      },
      {
        label: "Streaming",
        detail:
          "SSE responses, persistent conversations, and a React 19 client that handles model and provider state.",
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
      "This site: React, Tailwind v4, and shadcn/ui, built as a backend-first portfolio with light and dark themes.",
    highlight:
      "It is the frontend counterpart: a system I can design, build, and keep accessible without pretending the backend is the only interesting part.",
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
      "Coursework in Java, C, Python, SQL, algorithms, and databases—the base under the backend work.",
    highlight:
      "It is the base I still fall back on when a data structure or database decision needs first principles.",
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
      "A hackathon tool that turns Codee analysis into automated HTML reports and CI notifications.",
    highlight:
      "It shows how I work when time is short: automate the boring parts, produce something readable, and ship.",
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
