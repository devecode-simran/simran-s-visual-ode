import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Simran Sinha — Full Stack Developer & UI/UX Craftsman" },
      { name: "description", content: "Portfolio of Simran Sinha, a Bengaluru-based full stack developer crafting high-performance digital experiences with a designer's eye and an engineer's precision." },
      { property: "og:title", content: "Simran Sinha — Full Stack Developer" },
      { property: "og:description", content: "Crafting high-performance digital experiences with a designer's eye and an engineer's precision." },
    ],
  }),
  component: Index,
});

const projects = [
  {
    n: "01",
    year: "2025",
    title: "Real-Time MedTech Chat Platform",
    subtitle: "Architecture & Frontend Design",
    tag: "React · Node · WebSockets · FastAPI",
    image: project1,
    blurb: "A sleek, clean clinical interface for real-time diagnostic conversations between practitioners and patients.",
    impact: "Scaled to 300+ active clinical users and load-tested for 2,000+ concurrent connections. Reduced processing latency by 30% with sub-1-second production response times.",
    metrics: [
      { k: "Active users", v: "300+" },
      { k: "Concurrent", v: "2,000+" },
      { k: "Latency", v: "−30%" },
    ],
  },
  {
    n: "02",
    year: "2024",
    title: "High-Growth Full-Stack CRM",
    subtitle: "Performance Optimization & SEO",
    tag: "React · Node · MySQL",
    image: project2,
    blurb: "A minimalist data-visualization CRM tuned for speed, discoverability, and high-intent lead capture.",
    impact: "Improved lead capture efficiency by 25%. Engineered lazy loading and code splitting to achieve a 40%+ improvement in Lighthouse performance scores.",
    metrics: [
      { k: "Lead capture", v: "+25%" },
      { k: "Lighthouse", v: "+40%" },
      { k: "Bundle", v: "Split" },
    ],
  },
  {
    n: "03",
    year: "2024",
    title: "Secure Payment & Messaging System",
    subtitle: "End-to-End Application",
    tag: "Python · MySQL · CSS3 · Relational Schemas",
    image: project3,
    blurb: "An end-to-end transactional and messaging stack with hardened schemas and audit-ready data flows.",
    impact: "Designed scalable relational database schemas with composite indexes for sub-100ms response times under high-traffic conditions.",
    metrics: [
      { k: "Response", v: "<100ms" },
      { k: "Indexes", v: "Composite" },
      { k: "Scope", v: "End-to-end" },
    ],
  },
];

function Nav() {
  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(96%,72rem)]">
      <nav className="flex items-center justify-between rounded-full border border-border bg-background/75 px-5 py-2.5 backdrop-blur-md">
        <a href="#top" className="font-serif text-lg tracking-tight text-foreground">
          Simran Sinha
        </a>
        <ul className="flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <li><a href="#work" className="transition-colors hover:text-foreground">Work</a></li>
          <li><a href="#about" className="transition-colors hover:text-foreground">About</a></li>
          <li><a href="#contact" className="transition-colors hover:text-foreground">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative px-6 pt-40 pb-24 md:px-12 md:pt-48 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>N°01 — Portfolio</span>
          <span className="hidden md:inline">MMXXV / Vol. I</span>
        </div>
        <div className="mt-12 border-t border-border pt-12 md:mt-16 md:pt-16">
          <h1 className="font-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl md:text-[5.5rem] lg:text-[7rem]">
            Simran Sinha
            <span className="block text-muted-foreground italic">— crafting</span>
            <span className="block">high-performance</span>
            <span className="block">digital experiences</span>
            <span className="block text-muted-foreground italic">with a designer's eye</span>
            <span className="block">& an engineer's precision.</span>
          </h1>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4 md:mt-16">
          <span className="inline-flex items-center gap-3 rounded-full border border-foreground/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
            Full Stack Developer
            <span className="text-muted-foreground">/</span>
            Based in Bengaluru
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Available — Q3 2026
          </span>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="border-t border-border px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              §02 — Selected Work
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-6xl">
              An album of <span className="italic text-muted-foreground">recent</span> works.
            </h2>
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:inline">
            03 Projects
          </span>
        </div>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
          {projects.map((p, i) => (
            <article
              key={p.n}
              className={`grid grid-cols-12 gap-6 md:gap-10 ${i % 2 === 1 ? "md:[&>figure]:order-2" : ""}`}
            >
              <figure className="group relative col-span-12 cursor-pointer overflow-hidden bg-muted md:col-span-8">
                <img
                  src={p.image}
                  alt={p.title}
                  width={1280}
                  height={1600}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] md:aspect-[5/4]"
                />
                <figcaption
                  aria-hidden
                  className="pointer-events-none absolute inset-0 flex translate-y-3 flex-col justify-between bg-foreground/92 p-6 text-background opacity-0 backdrop-blur-[2px] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 md:p-10"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-background/70">
                    <span>Engineering Impact</span>
                    <span>{p.n}</span>
                  </div>
                  <p className="max-w-xl font-serif text-2xl leading-snug tracking-tight md:text-3xl">
                    {p.impact}
                  </p>
                  <dl className="grid grid-cols-3 gap-4 border-t border-background/25 pt-5 font-mono text-[10px] uppercase tracking-[0.22em]">
                    {p.metrics.map((m) => (
                      <div key={m.k}>
                        <dt className="text-background/60">{m.k}</dt>
                        <dd className="mt-1 text-background">{m.v}</dd>
                      </div>
                    ))}
                  </dl>
                </figcaption>
              </figure>
              <div className="col-span-12 flex flex-col justify-between md:col-span-4">
                <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span>{p.n}</span>
                  <span>{p.year}</span>
                </div>
                <div className="mt-6 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    {p.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    {p.blurb}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground">
                    {p.tag}
                  </span>
                  <a
                    href="#"
                    className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground"
                  >
                    View
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 md:gap-12">
        <div className="col-span-12 md:col-span-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            §03
          </p>
        </div>
        <div className="col-span-12 md:col-span-6">
          <h2 className="font-serif text-5xl leading-[1] tracking-[-0.02em] text-foreground md:text-7xl lg:text-[6.5rem]">
            Between <span className="italic text-muted-foreground">pixel</span>
            <span className="block">& <span className="italic text-muted-foreground">protocol</span>.</span>
          </h2>
        </div>
        <div className="col-span-12 space-y-6 text-sm leading-relaxed text-foreground md:col-span-5 md:pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            2.5+ years · Production web applications · Startup velocity
          </p>
          <p>
            I'm a Full Stack Developer with 2.5+ years of experience building
            production-grade web applications in fast-paced startup environments.
            I treat interfaces as artifacts and systems as architecture — shipping
            for clinical platforms, CRMs, and transactional products where craft
            on the surface and rigor underneath are the same discipline.
          </p>
          <p className="text-muted-foreground">
            My work lives at the seam between aesthetics and infrastructure: type systems
            and TypeScript, motion design and message queues, color theory and caching
            layers. I build the database schema with the same care as the easing curve.
          </p>
          <div className="mt-10 border-t border-border pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Skills Matrix
            </p>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {[
                { k: "Frontend", v: "React · TypeScript · Tailwind · Figma" },
                { k: "Backend", v: "Node.js · FastAPI · Python · MySQL · WebSockets" },
                { k: "Optimization", v: "Core Web Vitals · Latency Reduction" },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-12 gap-4 py-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <dt className="col-span-4 text-muted-foreground">{row.k}</dt>
                  <dd className="col-span-8 text-foreground">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="border-t border-border px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>§04 — Contact</span>
          <span className="hidden sm:inline">Available — Q3 2026</span>
        </div>
        <a
          href="mailto:sinhasimran10@gmail.com"
          className="mt-10 block break-all font-serif text-[2.25rem] leading-[1.05] tracking-[-0.02em] text-foreground transition-opacity hover:opacity-70 sm:text-6xl md:text-7xl lg:text-[7.5rem]"
        >
          sinhasimran10@gmail.com
        </a>
        <div className="mt-12 flex flex-col gap-8 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Open to senior full-stack and product engineering roles, contract collaborations,
            and editorial product work.
          </p>
          <ul className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground">
            <li>
              <a
                href="mailto:sinhasimran10@gmail.com"
                aria-label="Email Simran"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/simransinha1312"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Github className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© MMXXVI — Simran Sinha</span>
          <span>Bengaluru / 12.97°N 77.59°E</span>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <Hero />
      <Work />
      <About />
      <Contact />
    </main>
  );
}
