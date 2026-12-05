import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function ResumeLink({
  className = "",
  variant = "primary",
}: {
  className?: string;
  variant?: "primary" | "link";
}) {
  if (variant === "link") {
    return (
      <a
        href={site.resume}
        download
        className={`group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent ${className}`}
      >
        Download résumé
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-y-0.5"
        >
          ↓
        </span>
      </a>
    );
  }

  return (
    <Button
      href={site.resume}
      download
      variant="primary"
      className={`group ${className}`}
    >
      Download résumé
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-y-0.5"
      >
        ↓
      </span>
    </Button>
  );
}
