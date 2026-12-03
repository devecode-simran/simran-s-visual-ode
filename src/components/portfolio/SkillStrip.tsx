import { skills } from "@/lib/site";
import { Badge } from "@/components/ui/badge";

const highlights = [
  ...new Set([
    "React",
    "TypeScript",
    "Figma",
    "Node.js",
    ...skills.flatMap((g) => g.items.slice(0, 2)),
  ]),
].slice(0, 10);

/** Static skill strip — no scrolling animation */
export function SkillStrip() {
  return (
    <div className="border-y border-border bg-accent-bright/6 px-6 py-4 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {highlights.map((item) => (
          <Badge key={item} variant="pill" className="border-transparent bg-transparent hover:border-transparent">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}
