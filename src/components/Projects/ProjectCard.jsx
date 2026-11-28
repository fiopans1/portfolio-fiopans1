import { Link } from "react-router-dom";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { ArrowRight } from "lucide-react";
import Tag from "@/components/ui/tag";
import ProjectImage from "@/components/Projects/ProjectImage";

const externalLink =
  "inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
        className="block overflow-hidden rounded-[12px] border border-border bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <ProjectImage
          project={project}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          loading="lazy"
          decoding="async"
          width="600"
          height="375"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">{project.year}</span>
          <div className="flex items-center gap-1">
            <a
              href={project.ghLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
              className={externalLink}
            >
              <BsGithub aria-hidden="true" className="size-4" />
            </a>
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo (opens in a new tab)`}
                className={externalLink}
              >
                <CgWebsite aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-primary">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Read case study
          <span className="sr-only">: {project.title}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

export default ProjectCard;
