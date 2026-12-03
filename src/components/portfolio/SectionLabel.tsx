import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: ReactNode;
  number?: string;
  className?: string;
};

export function SectionLabel({ children, number, className = "" }: SectionLabelProps) {
  return (
    <p className={cn("type-label flex items-center gap-3 text-muted-foreground", className)}>
      {number && <Badge variant="section">{number}</Badge>}
      {children}
    </p>
  );
}
