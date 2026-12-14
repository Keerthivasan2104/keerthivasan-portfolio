import Link from "next/link";
import type { ReactNode } from "react";
import { SectionLink } from "@/components/site/SectionLink";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-deep px-6 py-3.5 text-on-accent shadow-[0_14px_30px_-14px_rgba(255,90,31,0.75)] hover:bg-[#f04f14]",
  secondary:
    "bg-surface px-6 py-3.5 text-ink shadow-[0_14px_30px_-20px_rgba(0,0,0,0.35)] hover:text-accent-deep",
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

  if (href.startsWith("#") || href.startsWith("/#")) {
    return (
      <SectionLink href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </SectionLink>
    );
  }

  if (
    external ||
    download ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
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
