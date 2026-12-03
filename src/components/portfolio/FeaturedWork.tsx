import { useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { featuredProjects } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { ProjectLinks } from "@/components/portfolio/ProjectLinks";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";

export function FeaturedWork() {
  const items = featuredProjects();
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug ?? "");
  const active = items.find((project) => project.slug === activeSlug) ?? items[0];

  if (!active) return null;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = items.findIndex((project) => project.slug === active.slug);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? items[(index + 1) % items.length]
        : items[(index - 1 + items.length) % items.length];
    setActiveSlug(next.slug);
    document.getElementById(`project-tab-${next.slug}`)?.focus();
  }

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Featured products"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-2"
      >
        {items.map((project) => {
          const selected = project.slug === active.slug;
          return (
            <button
              key={project.slug}
              id={`project-tab-${project.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="featured-project-panel"
              tabIndex={selected ? 0 : -1}
              data-cursor="pointer"
              onClick={() => setActiveSlug(project.slug)}
              className={`min-h-11 rounded-full border px-4 font-mono text-[0.6875rem] uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {project.title}
            </button>
          );
        })}
      </div>

      <div
        id="featured-project-panel"
        role="tabpanel"
        aria-labelledby={`project-tab-${active.slug}`}
        className="mt-6 grid items-stretch gap-6 lg:grid-cols-2"
      >
        <div className="editorial-frame overflow-hidden">
          {active.preview ? <ProjectPreview kind={active.preview} interactive /> : null}
        </div>
        <div className="flex flex-col justify-center">
          <p className="type-label text-muted-foreground">{active.subtitle}</p>
          <h3 className="type-subheading mt-2 text-foreground">{active.title}</h3>
          <p className="type-body mt-4 max-w-xl text-muted-foreground">{active.impact}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {active.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="pill">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ProjectLinks links={active.links} />
            <Link
              to="/projects/$slug"
              params={{ slug: active.slug }}
              className="inline-flex min-h-11 items-center font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-foreground underline decoration-accent-bright decoration-2 underline-offset-4"
              data-cursor="pointer"
            >
              Case study
            </Link>
          </div>
          <p className="mt-4 type-caption text-muted-foreground">
            Use the sketch controls, or the arrow keys on the tabs.
          </p>
        </div>
      </div>
    </div>
  );
}
