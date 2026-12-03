import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { PageShell } from "@/components/portfolio/PageShell";
import { SectionLabel } from "@/components/portfolio/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProject, projects } from "@/lib/projects";
import { contact } from "@/lib/site";
import { ProjectLinks } from "@/components/portfolio/ProjectLinks";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const project = getProject(params.slug);
    return {
      meta: [
        { title: project ? `${project.title} — Simran Sinha` : "Project — Simran Sinha" },
        { name: "description", content: project?.overview ?? "Project case study" },
      ],
    };
  },
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const num = String(currentIndex + 1).padStart(2, "0");

  return (
    <PageShell>
      <main className="text-foreground antialiased">
        <Nav />

        <article className="px-6 pb-16 pt-[calc(var(--nav-offset)+1.25rem)] md:px-12 md:pb-24 md:pt-[calc(var(--nav-offset)+2rem)]">
          <div className="mx-auto max-w-3xl animate-in">
            <Link
              to="/projects"
              className="portfolio-link"
              data-cursor="pointer"
            >
              ← All projects
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="type-project-num text-muted-foreground/40">{num}</span>
              <Badge variant="accent" className="border-transparent bg-accent-bright/20">
                {project.company}
              </Badge>
              <span className="type-caption uppercase text-muted-foreground">{project.period}</span>
            </div>

            <h1 className="type-display mt-6 text-foreground">{project.title}</h1>
            <p className="type-label mt-4 text-muted-foreground">{project.subtitle}</p>
            <p className="type-body-lg mt-6 text-foreground">{project.overview}</p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="pill">
                  {tag}
                </Badge>
              ))}
            </div>

            {project.links.length > 0 && (
              <div className="mt-8">
                <ProjectLinks links={project.links} />
              </div>
            )}
          </div>
        </article>

        <div className="px-6 md:px-12">
          <div className="mx-auto max-w-3xl">
            <div className="photo-frame editorial-frame overflow-hidden">
              {project.preview ? (
                <ProjectPreview kind={project.preview} interactive />
              ) : (
                <img
                  src={project.image ?? ""}
                  alt={project.title}
                  width={960}
                  height={540}
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>

        <section className="px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionLabel>Highlights</SectionLabel>
              <h2 className="type-heading mt-3 text-foreground">What I built</h2>
              <ul className="mt-8 space-y-5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-4 type-body text-foreground">
                    <span className="mt-1 type-body text-muted-foreground" aria-hidden>
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <Card className="border-border bg-secondary/50 shadow-none">
                <CardContent className="p-7 md:p-8">
                  <p className="type-label text-foreground">Impact</p>
                  <dl className="mt-6 divide-y divide-border">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="flex items-baseline justify-between py-4">
                        <dt className="type-caption uppercase text-muted-foreground">{metric.label}</dt>
                        <dd className="type-stat text-foreground">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {project.gallery.length > 1 && (
          <section className="border-t border-border px-6 py-12 md:px-12 md:py-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="type-subheading text-foreground">Gallery</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((src, i) => (
                  <div key={src} className="editorial-frame overflow-hidden">
                    <img
                      src={src}
                      alt={`${project.title} — view ${i + 1}`}
                      width={480}
                      height={360}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-border px-6 py-16 md:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <p className="type-label text-muted-foreground">Next project</p>
              <Link
                to="/projects/$slug"
                params={{ slug: nextProject.slug }}
                className="type-subheading mt-2 block text-foreground transition-opacity duration-200 hover:opacity-75"
                data-cursor="pointer"
              >
                {nextProject.title} →
              </Link>
            </div>
            <Button variant="portfolio" size="portfolio" asChild>
              <a href={`mailto:${contact.email}`} data-cursor="pointer">
                Work together
              </a>
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </PageShell>
  );
}
