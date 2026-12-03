import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { PageShell } from "@/components/portfolio/PageShell";
import { SkillStrip } from "@/components/portfolio/SkillStrip";
import { HeroPortrait } from "@/components/portfolio/HeroPortrait";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { FeaturedWork } from "@/components/portfolio/FeaturedWork";
import { SkillsShowcase } from "@/components/portfolio/SkillsShowcase";
import { SectionLabel } from "@/components/portfolio/SectionLabel";
import { AvailabilityBadge } from "@/components/portfolio/AvailabilityBadge";
import { ResumeActions } from "@/components/portfolio/ResumeActions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/lib/projects";
import { contact, experience, education, talentStats } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Simran Sinha - Full Stack Developer" },
      {
        name: "description",
        content:
          "Frontend engineer and UI/UX-focused full stack developer in Bengaluru — React, TypeScript, design systems, and high-performance interfaces.",
      },
      { property: "og:title", content: "Simran Sinha -Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Crafting polished, performant web interfaces with a designer's eye and an engineer's precision.",
      },
    ],
  }),
  component: Index,
});

function Hero() {
  return (
    <section id="top" className="hero-section px-6 md:px-12">
      <div className="hero-section__grid mx-auto max-w-7xl">
        <div className="hero-section__content animate-in">
          <div className="hero-section__badges flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <AvailabilityBadge />
            <Badge variant="accent">Frontend · UI/UX · Full Stack</Badge>
          </div>

          <h1 className="type-display text-center text-foreground md:text-left">
            I design &amp; build{" "}
            <span className="accent-word italic text-foreground">interfaces</span> — the kind people
            actually enjoy using.
          </h1>

          <div className="hero-section__portrait hero-section__portrait--mobile">
            <HeroPortrait size="hero" showTag={false} />
          </div>

          <p className="hero-section__lead type-body-lg text-center text-muted-foreground md:text-left">
            Full-stack developer in Bengaluru. I care about the details — spacing, load time, and
            how a screen feels the first time someone opens it.
          </p>

          <p className="hero-section__meta type-label text-center text-muted-foreground md:text-left">
            Bengaluru · React · TypeScript · Figma · Node.js
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 type-body text-foreground md:justify-start">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="underline decoration-accent-bright/70 underline-offset-4 hover:decoration-accent-bright"
                data-cursor="pointer"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.phoneHref}
                className="underline decoration-accent-bright/70 underline-offset-4 hover:decoration-accent-bright"
                data-cursor="pointer"
              >
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-accent-bright/70 underline-offset-4 hover:decoration-accent-bright"
                data-cursor="pointer"
              >
                {contact.githubLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>

          <div className="hero-section__stats flex flex-wrap justify-center gap-2 md:justify-start">
            {talentStats.map((stat) => (
              <Badge key={stat.label} variant="stat" className="gap-2">
                <span className="type-stat--sm text-foreground">{stat.value}</span>
                <span>{stat.label}</span>
              </Badge>
            ))}
          </div>

          <div className="hero-section__actions">
            <Button variant="portfolio" size="portfolio" asChild>
              <Link to="/projects" data-cursor="pointer">
                View my work
              </Link>
            </Button>
            <Button variant="portfolioOutline" size="portfolio" asChild>
              <a href="#skills" data-cursor="pointer">
                Explore skills
              </a>
            </Button>
            <ResumeActions inline size="portfolio" />
          </div>
        </div>

        <div className="hero-section__portrait hero-section__portrait--aside animate-in animate-in-delay-2">
          <HeroPortrait size="hero" />
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel number="02">Selected work</SectionLabel>
            <h2 className="type-heading mt-4 text-foreground">
              Churn, Mendit, and Finance Tracker
            </h2>
            <p className="type-body mt-4 max-w-xl text-muted-foreground">
              Three products I designed and built — switch between them, try the sketch, then open
              the repo or the live app.
            </p>
          </div>
          <Link to="/projects" className="portfolio-link" data-cursor="pointer">
            See all →
          </Link>
        </div>
        <FeaturedWork />
        <div className="mt-16 space-y-16 md:mt-24 md:space-y-20">
          <h3 className="type-label text-muted-foreground">Client &amp; academic work</h3>
          {projects
            .filter((project) => project.kind === "client")
            .map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionLabel number="03">About me</SectionLabel>
            <h2 className="type-heading mt-4 text-foreground">
              Where design taste meets <span className="accent-word italic text-foreground">clean code</span>
            </h2>
            <div className="mt-8 flex justify-center lg:hidden">
              <HeroPortrait showTag={false} className="max-w-[200px]" />
            </div>
            <p className="type-body-lg mt-6 max-w-md text-foreground">
              I build production-grade web apps with a frontend-first mindset — React architecture,
              responsive layouts, Figma-to-code workflows, and the engineering depth to back every
              pixel.
            </p>
            <p className="type-body mt-4 max-w-md text-muted-foreground">
              Trusted to own UI systems end-to-end: wireframes → component libraries → performance
              audits → production deploys.
            </p>

            <div className="mt-12 border-t border-border pt-8">
              <p className="type-label text-muted-foreground">Experience</p>
              <ul className="mt-6 divide-y divide-border">
                {experience.map((job) => (
                  <li key={job.company} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="type-subheading text-foreground">{job.company}</p>
                      <p className="type-caption uppercase text-muted-foreground">{job.period}</p>
                    </div>
                    <p className="type-label mt-1 !text-[0.7rem] text-muted-foreground">
                      {job.role}
                    </p>
                    <p className="type-body mt-2 text-muted-foreground">{job.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <p className="type-label text-muted-foreground">Education</p>
              <ul className="mt-6 divide-y divide-border">
                {education.map((edu) => (
                  <li key={edu.degree} className="py-5 first:pt-0 last:pb-0">
                    <p className="type-subheading text-foreground">{edu.degree}</p>
                    <p className="type-body mt-1 text-foreground">{edu.school}</p>
                    <p className="type-caption mt-1 uppercase text-muted-foreground">{edu.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="hidden justify-end lg:flex">
              <HeroPortrait showTag={false} className="max-w-[220px]" />
            </div>
            <Card className="border-accent-bright/35 bg-accent-bright/10 shadow-none">
              <CardContent className="p-7 md:p-8">
                <p className="type-label text-foreground">What I bring to a team</p>
                <ul className="mt-6 space-y-4">
                  {[
                    "Pixel-level UI with strong layout & typography instincts",
                    "Reusable React architecture — components, state & perf",
                    "Figma → production with design system thinking",
                    "Full-stack fluency when the product needs more depth",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 type-body text-foreground">
                      <span className="mt-1 type-body text-muted-foreground" aria-hidden>
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <PageShell>
      <main className="text-foreground antialiased">
        <Nav />
        <Hero />
        <SkillStrip />
        <SkillsShowcase />
        <Work />
        <About />
        <Footer />
      </main>
    </PageShell>
  );
}
