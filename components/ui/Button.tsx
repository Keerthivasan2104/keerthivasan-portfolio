import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-deep px-6 py-3.5 text-on-accent hover:-translate-y-0.5 hover:bg-[#ff6f3c]",
  secondary:
    "border border-line bg-surface px-6 py-3.5 text-ink hover:-translate-y-0.5 hover:border-ink/25",
  ghost: "px-1 py-1 text-ink underline-offset-4 hover:underline",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  download = false,
  ariaLabel,
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (external || download || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
