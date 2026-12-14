"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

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
        className="display-md break-all text-[clamp(1rem,4.2vw,2rem)] leading-tight text-ink underline-offset-8 hover:text-accent hover:underline"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="hover-lift rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted transition-all hover:border-ink/25 hover:text-ink"
        aria-live="polite"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
