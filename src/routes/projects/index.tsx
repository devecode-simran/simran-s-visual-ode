import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { PageShell } from "@/components/portfolio/PageShell";
import { SkillStrip } from "@/components/portfolio/SkillStrip";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { SectionLabel } from "@/components/portfolio/SectionLabel";
import { projects, type ProjectKind } from "@/lib/projects";

const filters: { id: "all" | ProjectKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product", label: "Churn, Mendit, Finance" },
  { id: "client", label: "Client work" },
];

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Simran Sinha" },
      {
        name: "description",
        content:
          "Churn (RetainIQ), Mendit, and Finance Tracker — plus client interface work. GitHub and Vercel links on each product.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = projects.filter((project) => filter === "all" || project.kind === filter);

  return (
    <PageShell>
      <main className="text-foreground antialiased">
        <Nav />
        <section className="px-6 pb-12 pt-[calc(var(--nav-offset)+1.25rem)] md:px-12 md:pb-20 md:pt-[calc(var(--nav-offset)+2rem)]">
          <div className="mx-auto max-w-3xl animate-in">
            <SectionLabel>All projects</SectionLabel>
            <h1 className="type-display mt-4 text-foreground">
              Frontend craft, <span className="accent-word italic text-foreground">full-stack</span> depth
            </h1>
            <p className="type-body-lg mt-5 text-muted-foreground">
              RetainIQ (churn), Mendit, and Finance Tracker are the products. Client work sits in
              the same list — filter it, then open a case study, GitHub, or the live app.
            </p>
            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {filters.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    data-cursor="pointer"
                    onClick={() => setFilter(item.id)}
                    className={`min-h-11 rounded-full border px-4 font-mono text-[0.6875rem] uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      selected
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <SkillStrip />

        <section className="px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl space-y-16 md:space-y-20">
            {visible.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={projects.findIndex((item) => item.slug === project.slug)}
              />
            ))}
          </div>
        </section>

        <section className="border-t border-border px-6 py-12 md:px-12">
          <div className="mx-auto max-w-7xl text-center">
            <Link
              to="/"
              className="portfolio-link"
              data-cursor="pointer"
            >
              ← Back to home
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </PageShell>
  );
}
