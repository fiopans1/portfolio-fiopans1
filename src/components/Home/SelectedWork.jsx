import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import ProjectCard from "@/components/Projects/ProjectCard";

const spotlightProjects = projects.slice(0, 3);

export function SelectedWork() {
  return (
    <section
      id="selected-work"
      className="mt-16 sm:mt-24"
      aria-labelledby="selected-work-title"
    >
      <SectionHeading
        id="selected-work-title"
        title="Selected backend work"
        description="A Spring Security task platform, a multi-provider LLM workspace, and this site. Different stacks, one priority: make the backend hold."
        action={
          <Button asChild variant="outline" size="sm">
            <Link to="/projects">All projects</Link>
          </Button>
        }
      />

      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {spotlightProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

export default SelectedWork;
