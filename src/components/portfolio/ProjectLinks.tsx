import type { ProjectLink } from "@/lib/projects";

type ProjectLinksProps = {
  links: ProjectLink[];
  /** Card rows show the live demo and the main repo. Case studies show every link. */
  compact?: boolean;
};

export function ProjectLinks({ links, compact = false }: ProjectLinksProps) {
  const visible = compact ? links.filter((link) => link.label === "Vercel" || link.label === "GitHub") : links;
  if (visible.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {visible.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          data-cursor="pointer"
          className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-4 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-foreground transition-colors duration-200 hover:border-accent-bright/60 hover:bg-accent-bright/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {link.label}
          <span aria-hidden className="ml-2">
            ↗
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}
