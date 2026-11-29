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
        description="Backend case studies from Diego Suárez Ramos, a backend developer at Denodo: a Spring Security task platform, a multi-provider LLM workspace, and more."
        url="/projects"
        keywords="fiopans1 projects, Denodo backend developer, Java backend projects, Spring Boot projects, Spring Security, REST APIs, backend developer portfolio"
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PageHeader
        title="Projects"
        description="Case studies with the context, stack, and decisions behind the work—including a Spring Security task platform and a multi-LLM workspace."
      />

      <ProjectsGrid className="mt-12" />
    </Container>
  );
};

export default ProjectsPage;
