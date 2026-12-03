import Image from "next/image";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Figure — every image in a case study should use this                */
/* ------------------------------------------------------------------ */

export function Figure({
  src,
  alt,
  caption,
  aspect = "16 / 10",
  priority = false,
  contain = false,
}: {
  src?: string;
  alt: string;
  caption?: ReactNode;
  aspect?: string;
  priority?: boolean;
  contain?: boolean;
}) {
  return (
    <figure className="my-10">
      <div
        className={`relative overflow-hidden rounded-[1.5rem] border border-line bg-surface ${
          contain
            ? ""
            : "bg-[radial-gradient(circle_at_20%_20%,var(--color-accent-soft),transparent_60%)]"
        }`}
        style={{ aspectRatio: aspect }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 900px"
            className={contain ? "object-contain p-6" : "object-cover"}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
            <span className="eyebrow">Image slot</span>
            <p className="max-w-sm text-sm text-muted">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs leading-relaxed text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Callout — for a key insight or constraint                           */
/* ------------------------------------------------------------------ */

export function Callout({
  label,
  children,
  tone = "accent",
}: {
  label?: string;
  children: ReactNode;
  tone?: "accent" | "warning" | "danger";
}) {
  const border = {
    accent: "border-accent",
    warning: "border-warning",
    danger: "border-danger",
  }[tone];

  return (
    <aside
      className={`my-10 rounded-r-2xl border-l-[3px] ${border} bg-surface py-5 pl-6 pr-5`}
    >
      {label ? <p className="eyebrow mb-2">{label}</p> : null}
      <div className="text-[1.0625rem] leading-relaxed text-ink">{children}</div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* BeforeAfter — side by side comparison                              */
/* ------------------------------------------------------------------ */

export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
}: {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  return (
    <div className="my-10 grid gap-4 md:grid-cols-2">
      <div className="rounded-[1.5rem] border border-line bg-surface p-4">
        <p className="eyebrow mb-3 text-danger">{beforeLabel}</p>
        {before}
      </div>
      <div className="rounded-[1.5rem] border border-line bg-surface p-4">
        <p className="eyebrow mb-3 text-success">{afterLabel}</p>
        {after}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Outcome — a result / metric block                                  */
/* ------------------------------------------------------------------ */

export function Outcome({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <div className="my-10 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="bg-surface px-6 py-6">
          <p className="font-display text-3xl font-bold leading-none tracking-tight text-accent">
            {item.value}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Steps — numbered process or role list                              */
/* ------------------------------------------------------------------ */

export function Steps({
  items,
}: {
  items: { title: string; body: ReactNode }[];
}) {
  return (
    <ol className="my-10 flex list-none flex-col gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line">
      {items.map((item, i) => (
        <li key={item.title} className="bg-surface px-6 py-5">
          <div className="flex gap-4">
            <span className="mt-0.5 font-mono text-xs text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="font-medium text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* TwoCol — text + supporting note                                    */
/* ------------------------------------------------------------------ */

export function TwoCol({
  children,
  aside,
}: {
  children: ReactNode;
  aside: ReactNode;
}) {
  return (
    <div className="my-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
      <div>{children}</div>
      <aside className="rounded-[1.5rem] border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
        {aside}
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Draft — visible placeholder for content that still needs writing    */
/* ------------------------------------------------------------------ */

export function Draft({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 rounded-xl border border-dashed border-warning/60 bg-warning/5 px-5 py-4">
      <p className="eyebrow mb-1.5 text-warning">Draft — needs your input</p>
      <div className="text-sm leading-relaxed text-ink/80">{children}</div>
    </div>
  );
}
