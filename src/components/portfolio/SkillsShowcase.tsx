import { skills, talentStats } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionLabel } from "./SectionLabel";

export function SkillsShowcase() {
  return (
    <section id="skills" className="border-y border-border bg-secondary/40 px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <SectionLabel number="01">Skills & strengths</SectionLabel>
            <h2 className="type-heading mt-4 text-foreground">
              Frontend craft, <span className="accent-word italic text-foreground">UI instinct</span>, full-stack
              execution
            </h2>
            <p className="type-body-lg mt-5 text-muted-foreground">
              The stack changes. What I optimize for doesn&apos;t — clarity, speed, and interfaces
              that feel intentional.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-lg">
            {talentStats.map((stat) => (
              <Card key={stat.label} className="stat-card border-border shadow-none">
                <CardContent className="p-4 px-5 text-center">
                  <p className="stat-card__value">{stat.value}</p>
                  <p className="stat-card__label">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {skills.map((group, i) => (
            <Card
              key={group.category}
              className="skill-card border-border shadow-none"
              style={{ transform: i === 1 ? "rotate(0.4deg)" : i === 2 ? "rotate(-0.3deg)" : undefined }}
            >
              <CardContent className="p-6 md:p-7">
                <p className="type-label text-muted-foreground">{group.category}</p>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 type-body text-foreground">
                      <Badge
                        variant="section"
                        className="type-label flex h-5 w-5 min-w-5 items-center justify-center border border-accent-bright/40 bg-transparent p-0 !text-[10px] normal-case"
                        aria-hidden
                      >
                        ✦
                      </Badge>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
