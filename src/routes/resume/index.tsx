import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { PageShell } from "@/components/portfolio/PageShell";
import { ResumeActions } from "@/components/portfolio/ResumeActions";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import {
  contact,
  education,
  experience,
  focusAreas,
  resume,
  skills,
} from "@/lib/site";
import { Download, Printer } from "lucide-react";

export const Route = createFileRoute("/resume/")({
  head: () => ({
    meta: [
      { title: "Resume — Simran Sinha" },
      {
        name: "description",
        content: "Resume of Simran Sinha — Frontend & Full Stack Developer in Bengaluru.",
      },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <PageShell>
      <main className="text-foreground antialiased">
        <Nav />

        <div className="resume-print-hide border-b border-border px-6 py-4 md:px-12">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 pt-[calc(var(--nav-offset)+0.5rem)]">
            <Link to="/" className="portfolio-link" data-cursor="pointer">
              ← Back to portfolio
            </Link>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="portfolioOutline"
                size="portfolio"
                className="gap-2"
                onClick={() => window.print()}
                data-cursor="pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden />
                Print / Save PDF
              </Button>
              <Button variant="portfolio" size="portfolio" className="gap-2" asChild>
                <a href={resume.pdfPath} download={resume.pdfFileName} data-cursor="pointer">
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  Download
                </a>
              </Button>
            </div>
          </div>
        </div>

        <article className="resume-document mx-auto max-w-3xl px-6 py-12 md:px-12 md:py-16">
          <header className="border-b border-border pb-8">
            <p className="type-label text-muted-foreground">Resume</p>
            <h1 className="type-display mt-2 text-foreground">Simran Sinha</h1>
            <p className="type-subheading mt-2 text-foreground">
              Frontend &amp; Full Stack Developer
            </p>
            <p className="type-body mt-4 text-muted-foreground">
              UI/UX-focused engineer building polished, performant web interfaces — React,
              TypeScript, design systems, and full-stack delivery.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 type-caption text-muted-foreground">
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-foreground">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="hover:text-foreground">
                  {contact.phone}
                </a>
              </li>
              <li>{contact.location}</li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground"
                >
                  {contact.githubLabel}
                </a>
              </li>
            </ul>
          </header>

          <section className="mt-10">
            <h2 className="type-label text-foreground">Experience</h2>
            <ul className="mt-5 divide-y divide-border">
              {experience.map((job) => (
                <li key={job.company} className="py-5 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="type-subheading text-foreground">{job.company}</p>
                    <p className="type-caption uppercase text-muted-foreground">{job.period}</p>
                  </div>
                  <p className="type-label mt-1 !text-[0.7rem] text-muted-foreground">{job.role}</p>
                  <p className="type-body mt-2 text-muted-foreground">{job.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="type-label text-foreground">Selected projects</h2>
            <ul className="mt-5 space-y-4">
              {projects.map((project) => (
                <li key={project.slug} className="border-l-2 border-accent-bright/60 pl-4">
                  <p className="type-subheading text-foreground">{project.title}</p>
                  <p className="type-caption uppercase text-muted-foreground">
                    {project.company} · {project.period}
                  </p>
                  <p className="type-body mt-2 text-muted-foreground">{project.impact}</p>
                  {project.links.length > 0 && (
                    <p className="type-caption mt-2 normal-case tracking-normal text-muted-foreground">
                      {project.links.map((link) => link.href.replace(/^https:\/\//, "")).join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="type-label text-foreground">Skills</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {skills.map((group) => (
                <div key={group.category}>
                  <p className="type-label text-muted-foreground">{group.category}</p>
                  <p className="type-body mt-2 text-foreground">{group.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="type-label text-foreground">Education</h2>
            <ul className="mt-5 divide-y divide-border">
              {education.map((edu) => (
                <li key={edu.degree} className="py-4 first:pt-0">
                  <p className="type-subheading text-foreground">{edu.degree}</p>
                  <p className="type-body text-foreground">{edu.school}</p>
                  <p className="type-caption uppercase text-muted-foreground">{edu.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-lg border border-accent-bright/35 bg-accent-bright/10 p-6">
            <h2 className="type-label text-foreground">Focus</h2>
            <p className="type-body mt-3 text-muted-foreground">{focusAreas.join(" · ")}</p>
          </section>
        </article>

        <div className="resume-print-hide border-t border-border px-6 py-12 md:px-12">
          <div className="mx-auto flex max-w-3xl justify-center">
            <ResumeActions />
          </div>
        </div>

        <Footer />
      </main>
    </PageShell>
  );
}
