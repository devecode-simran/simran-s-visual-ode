import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground",
        accent:
          "rounded-full border border-accent-bright/40 bg-accent-bright/15 px-4 py-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-foreground shadow-none",
        availability:
          "rounded-full border border-accent-bright/35 bg-background px-4 py-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-foreground shadow-none",
        pill:
          "rounded-full border border-border bg-secondary px-3 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-muted-foreground shadow-none hover:border-accent-bright/35",
        stat:
          "rounded-full border border-border bg-background/80 px-3 py-1.5 font-mono text-[0.6875rem] font-normal uppercase tracking-[0.08em] text-muted-foreground shadow-none backdrop-blur-sm hover:border-accent-bright/30",
        section:
          "type-section-num inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-accent-bright/45 bg-transparent p-0 normal-case shadow-none",
        portrait:
          "mt-4 rounded-full border border-accent-bright/35 bg-background px-3 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-muted-foreground shadow-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
