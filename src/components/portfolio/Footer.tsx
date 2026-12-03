import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { ResumeActions } from "@/components/portfolio/ResumeActions";
import { featuredProjects } from "@/lib/projects";
import { contact } from "@/lib/site";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const products = featuredProjects();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contact" className="border-t border-border px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="type-label text-muted-foreground">Let&apos;s build something together</p>
        <a
          href={`mailto:${contact.email}`}
          className="type-email mt-5 block break-all text-foreground transition-opacity duration-200 hover:opacity-75"
          data-cursor="pointer"
        >
          {contact.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          data-cursor="pointer"
          className="mt-4 inline-flex min-h-11 items-center font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {copied ? "Email copied" : "Copy email"}
        </button>
        <p className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </p>
        <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
          {products.map((project) => {
            const href = project.links.find((link) => link.label === "Vercel")?.href ?? project.links[0]?.href;
            if (!href) return null;
            const live = project.links.some((link) => link.label === "Vercel");
            return (
              <li key={project.slug}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-link"
                  data-cursor="pointer"
                >
                  {project.title}
                  {live ? " on Vercel" : " on GitHub"} →
                </a>
              </li>
            );
          })}
        </ul>
        <ul className="mt-8 space-y-3 type-body">
          <li>
            <a
              href={contact.phoneHref}
              className="text-foreground transition-opacity duration-200 hover:opacity-75"
              data-cursor="pointer"
            >
              <span className="mr-3 type-caption uppercase text-muted-foreground">Phone</span>
              {contact.phone}
            </a>
          </li>
          <li>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="text-foreground transition-opacity duration-200 hover:opacity-75"
              data-cursor="pointer"
            >
              <span className="mr-3 type-caption uppercase text-muted-foreground">GitHub</span>
              {contact.githubLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li className="text-muted-foreground">
            <span className="mr-3 type-caption uppercase">Based in</span>
            {contact.location}
          </li>
        </ul>
        <Separator className="mt-8" />
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="portfolio-link"
              data-cursor="pointer"
            >
              LinkedIn →
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="portfolio-link"
              data-cursor="pointer"
            >
              {contact.githubLabel} →
            </a>
          </div>
          <ResumeActions />
        </div>
        <p className="mt-16 type-caption uppercase text-muted-foreground">
          © {new Date().getFullYear()} Simran Sinha — Frontend & Full Stack Developer
        </p>
      </div>
    </footer>
  );
}
