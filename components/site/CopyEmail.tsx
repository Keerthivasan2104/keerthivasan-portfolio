"use client";

import { useState } from "react";

export function CopyEmail({
  email,
  tone = "light",
}: {
  email: string;
  tone?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);
  const onDark = tone === "dark";

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className={`display-md break-all text-[clamp(1rem,4.2vw,2rem)] leading-tight underline-offset-8 hover:underline ${
          onDark ? "text-white hover:text-accent" : "text-ink hover:text-accent"
        }`}
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className={`hover-lift rounded-full border px-3.5 py-1.5 text-xs transition-all ${
          onDark
            ? "border-white/20 bg-white/5 text-white/60 hover:border-white/40 hover:text-white"
            : "border-line bg-surface text-muted hover:border-ink/25 hover:text-ink"
        }`}
        aria-live="polite"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
