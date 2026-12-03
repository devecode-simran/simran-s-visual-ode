import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { ProjectLinks } from "@/components/portfolio/ProjectLinks";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="mx-auto w-full max-w-3xl">
      <div className="editorial-frame overflow-hidden">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className={`${project.preview ? "relative block" : "project-card__media relative block"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          data-cursor="pointer"
          aria-label={`Open the ${project.title} case study`}
        >
          {project.preview ? (
            <div aria-hidden>
              <ProjectPreview kind={project.preview} />
            </div>
          ) : (
            <img
              src={project.image ?? ""}
              alt=""
              width={960}
              height={540}
              loading="lazy"
              className="editorial-frame__visual absolute inset-0 h-full w-full object-cover object-center"
            />
          )}
        </Link>
      </div>
      <div className="border border-t-0 border-border bg-card px-5 py-5 md:px-6 md:py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="type-label text-muted-foreground">
            <span className="mr-2 text-foreground">{num}</span>
            {project.subtitle}
          </p>
          <p className="type-caption uppercase text-muted-foreground">
            {project.company} · {project.period}
          </p>
        </div>
        <h3 className="type-subheading mt-2 text-foreground">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            data-cursor="pointer"
          >
            {project.title}
          </Link>
        </h3>
        <p className="type-body mt-3 text-muted-foreground">{project.impact}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="pill">
              {tag}
            </Badge>
          ))}
        </div>
        {project.links.length > 0 && (
          <div className="mt-5">
            <ProjectLinks links={project.links} compact />
          </div>
        )}
      </div>
    </article>
  );
}
