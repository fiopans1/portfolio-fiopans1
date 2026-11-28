import { Link, Navigate, useParams } from "react-router-dom";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { ArrowLeft } from "lucide-react";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";
import Tag from "@/components/ui/tag";
import ProjectMarkdown from "@/components/Projects/ProjectMarkdown";
import ProjectImage from "@/components/Projects/ProjectImage";
import { getProjectBySlug } from "@/data/projects";
import { breadcrumbJsonLd, projectJsonLd } from "@/data/seo";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <Container className="pb-24 pt-10 sm:pt-14">
      <Seo
        title={project.title}
        description={project.description}
        url={`/projects/${project.slug}`}
        type="article"
        keywords={project.tags.join(", ")}
        jsonLd={[
          projectJsonLd(project),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ]),
        ]}
      />

      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <ArrowLeft aria-hidden="true" className="size-3" />
        All projects
      </Link>

      <section
        className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16"
        aria-labelledby="project-title"
      >
        <div>
          <p className="text-sm font-medium text-primary">{project.year}</p>
          <h1
            id="project-title"
            className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl"
          >
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-foreground/80">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a
                href={project.ghLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BsGithub aria-hidden="true" />
                GitHub
              </a>
            </Button>
            {project.demoLink && (
              <Button asChild variant="outline">
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CgWebsite aria-hidden="true" />
                  Live demo
                </a>
              </Button>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-[18px] border border-border bg-card p-2">
          <ProjectImage
            project={project}
            alt={`Screenshot of the ${project.title} project`}
            className="aspect-[16/10] w-full rounded-[12px] object-cover"
            loading="lazy"
            decoding="async"
            width="1200"
            height="750"
          />
        </div>
      </section>

      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-16">
        <article className="min-w-0 border-t border-border pt-8">
          <ProjectMarkdown content={project.detailMarkdown} />
        </article>

        <aside className="border-t border-border pt-8 lg:sticky lg:top-28">
          <h2 className="text-sm font-semibold text-foreground">Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>

          <Separator className="my-8" />

          <h2 className="text-sm font-semibold text-foreground">Why it matters</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {project.highlight}
          </p>
        </aside>
      </div>

      {project.systemNotes?.length > 0 && (
        <section
          className="mt-16 border-t border-border pt-10"
          aria-labelledby="system-notes-title"
        >
          <div className="max-w-2xl">
            <h2
              id="system-notes-title"
              className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
            >
              System notes
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              The backend decisions and delivery details behind the case study.
            </p>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {project.systemNotes.map((note) => (
              <div key={note.label} className="border-t border-border pt-4">
                <p className="text-xs font-medium text-primary">{note.label}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {note.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
};

export default ProjectDetailPage;
