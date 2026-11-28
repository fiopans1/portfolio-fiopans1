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
        description="Backend-focused projects by Diego Suárez Ramos: Java, Spring Boot, Spring Security, APIs, data, and the frontend needed to ship complete products. Case studies, stack details, and source code."
        url="/projects"
        keywords="fiopans1 projects, Java backend projects, Spring Boot projects, Spring Security, REST APIs, backend developer portfolio, AI-assisted development"
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PageHeader
        title="Projects"
        description="Backend-focused case studies with the context, stack, and intent behind the work. Frontend included when the product needs it."
      />

      <ProjectsGrid className="mt-12" />
    </Container>
  );
};

export default ProjectsPage;
