import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectCard from "@/components/Projects/ProjectCard";

export function ProjectsGrid({ items = projects, className }) {
  return (
    <div
      className={cn(
        "grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

export default ProjectsGrid;
