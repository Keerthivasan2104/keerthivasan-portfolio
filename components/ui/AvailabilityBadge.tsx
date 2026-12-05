import { site } from "@/lib/site";

export function AvailabilityBadge({ label }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-sm text-muted">
      <span className="availability-dot h-2.5 w-2.5 shrink-0 rounded-full bg-accent-deep" />
      {label ?? site.availability}
    </span>
  );
}
