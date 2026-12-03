import { Badge } from "@/components/ui/badge";
import { availability } from "@/lib/site";

export function AvailabilityBadge() {
  return (
    <Badge variant="availability" className="gap-2">
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright ring-2 ring-accent-bright/30"
        aria-hidden
      />
      {availability.status}
      <span className="hidden text-muted-foreground sm:inline">· {availability.location}</span>
    </Badge>
  );
}
