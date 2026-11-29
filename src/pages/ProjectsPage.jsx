import Seo from "@/components/Seo";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import ProjectsGrid from "@/components/Projects/ProjectsGrid";
import { breadcrumbJsonLd } from "@/data/seo";

const ProjectsPage = () => {
  return (
    <Container className="pb-24 pt-12 sm:pt-16">
      <Seo
        title="Projects"
        description="Project case studies from Diego Suárez Ramos: F-Terminal, a native Rust terminal; Task Manager, a self-hosted Spring platform; Sandbox AI, a multi-provider LLM workspace; and more."
        url="/projects"
        keywords="fiopans1 projects, F-Terminal, Rust terminal, native terminal, Task Manager, Java Spring Boot projects, Sandbox AI, LLM workspace, Denodo backend developer"
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PageHeader
        title="Projects"
        description="Case studies with the context, stack, and decisions behind the work—from a native Rust terminal to a self-hosted Spring platform and a multi-LLM workspace."
      />

      <ProjectsGrid className="mt-12" />
    </Container>
  );
};

export default ProjectsPage;
