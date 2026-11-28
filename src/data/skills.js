import {
  BrainCircuit,
  Braces,
  FlaskConical,
  KeyRound,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  FaCss3Alt,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiApachemaven,
  SiGithubactions,
  SiHibernate,
  SiJquery,
  SiJunit5,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedux,
  SiSpringboot,
  SiSpringsecurity,
} from "react-icons/si";

export const skillGroups = [
  {
    id: "backend",
    label: "Backend",
    core: true,
    skills: [
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Spring Security", icon: SiSpringsecurity },
      { name: "OAuth2 / JWT", icon: KeyRound },
      { name: "JPA / Hibernate", icon: SiHibernate },
      { name: "Maven", icon: SiApachemaven },
      { name: "JUnit", icon: SiJunit5 },
    ],
  },
  {
    id: "apis-data",
    label: "APIs & data",
    skills: [
      { name: "REST APIs", icon: Braces },
      { name: "SQL", icon: FaDatabase },
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "React", icon: FaReact },
      { name: "JavaScript", icon: FaJs },
      { name: "jQuery", icon: SiJquery },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Redux", icon: SiRedux },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    skills: [
      { name: "Docker", icon: FaDocker },
      { name: "Git", icon: FaGitAlt },
      { name: "Python", icon: FaPython },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
  },
  {
    id: "ai",
    label: "AI engineering",
    skills: [
      { name: "AI-assisted coding", icon: Sparkles },
      { name: "LLM integration", icon: BrainCircuit },
      { name: "Test generation", icon: FlaskConical },
      { name: "Architecture review", icon: ShieldCheck },
    ],
  },
];
