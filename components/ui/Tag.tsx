import type { ReactNode } from "react";

export function Tag({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "success" | "warning" | "danger";
}) {
  const tones = {
    default: "border-line bg-surface text-muted",
    accent: "border-transparent bg-accent-soft text-accent",
    success: "border-transparent bg-success/10 text-success",
    warning: "border-transparent bg-warning/10 text-warning",
    danger: "border-transparent bg-danger/10 text-danger",
  } as const;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
