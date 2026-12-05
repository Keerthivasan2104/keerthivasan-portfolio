"use client";

import { useEffect, useRef, useState } from "react";

function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 7.4 5.3a2 2 0 0 0 2.2 0L20.5 7" />
    </svg>
  );
}

function fallbackCopy(text: string) {
  try {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    return true;
  } catch {
    return false;
  }
}

export function NavEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    let ok = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) ok = fallbackCopy(email);
    if (!ok) return;

    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="group relative hidden md:block">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${email} to clipboard`}
        className="hover-lift flex items-center gap-2 rounded-full border border-line/80 bg-surface/80 py-2.5 pl-3.5 pr-4 text-[0.875rem] font-medium text-ink shadow-[0_12px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl hover:border-accent-deep/40 hover:bg-surface hover:text-accent-deep"
      >
        <MailIcon className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-rotate-6" />
        {email}
      </button>

      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-[0.6875rem] font-semibold text-bg shadow-lg transition-all duration-200 ${
          copied
            ? "translate-y-0 opacity-100"
            : "translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        }`}
      >
        <span
          aria-hidden
          className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-ink"
        />
        {copied ? "Copied" : "Copy"}
      </span>
    </div>
  );
}
