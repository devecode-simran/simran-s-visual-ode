import { Link, useRouterState } from "@tanstack/react-router";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";

const links = [
  { label: "Home", to: "/" as const, short: "Home" },
  { label: "Projects", to: "/projects" as const, short: "Work" },
  { label: "Resume", to: "/resume" as const, short: "CV" },
  { label: "Skills", to: "/#skills" as const, short: "Skills" },
  { label: "About", to: "/#about" as const, short: "About" },
  { label: "Contact", to: "/#contact" as const, short: "Contact" },
];

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  if (to.startsWith("/#")) return pathname === "/";
  return pathname.startsWith(to);
}

function navLinkClass(active: boolean) {
  return `type-label !text-[0.68rem] transition-colors duration-200 sm:!text-xs ${
    active
      ? "text-foreground decoration-accent-bright underline decoration-2 underline-offset-4"
      : "text-muted-foreground hover:text-foreground"
  }`;
}

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 md:px-8 md:pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-border/80 bg-background/95 px-3 py-2 shadow-[0_2px_20px_rgb(17_17_17/0.04)] backdrop-blur-md sm:gap-3 sm:px-4 md:px-5 md:py-2.5">
        <Link
          to="/"
          className="type-name shrink-0 text-foreground transition-opacity duration-200 hover:opacity-80"
          data-cursor="pointer"
        >
          Simran Sinha
        </Link>
        <ul className="flex max-w-[42vw] items-center gap-1.5 overflow-x-auto sm:max-w-none sm:gap-2 md:gap-3 lg:gap-3">
          {links.map((link, i) => {
            const active = isActive(pathname, link.to);
            const isHash = link.to.includes("#");

            return (
              <li key={link.label} className="flex shrink-0 items-center gap-1.5 md:gap-2 lg:gap-3">
                {i > 0 && (
                  <Separator
                    orientation="vertical"
                    className="hidden h-3 sm:block"
                    aria-hidden
                  />
                )}
                {isHash ? (
                  <a href={link.to} className={navLinkClass(active)} data-cursor="pointer">
                    <span className="md:hidden">{link.short}</span>
                    <span className="hidden md:inline">{link.label}</span>
                  </a>
                ) : (
                  <Link
                    to={link.to}
                    className={navLinkClass(active)}
                    activeProps={{
                      className:
                        "text-foreground decoration-accent-bright underline decoration-2 underline-offset-4",
                    }}
                    data-cursor="pointer"
                  >
                    <span className="md:hidden">{link.short}</span>
                    <span className="hidden md:inline">{link.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Button
            variant="portfolio"
            size="portfolio"
            className="hidden px-4 py-2 text-[0.7rem] sm:inline-flex lg:px-6 lg:py-3 lg:text-[0.8125rem]"
            asChild
          >
            <a href="/#contact" data-cursor="pointer">
              Let&apos;s talk
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
