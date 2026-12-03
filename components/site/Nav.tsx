"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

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

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 px-3 pt-3 transition-all duration-300 md:px-5 md:pt-4 ${
          scrolled ? "pb-2" : "pb-0"
        }`}
      >
        <div className="mx-auto flex max-w-[86rem] items-center justify-between gap-3">
          {/* Left capsule: avatar + links */}
          <div className="flex items-center gap-0.5 rounded-full border border-line/80 bg-surface/80 p-1.5 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="group relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/15"
            >
              <Image
                src="/portrait.jpg"
                alt=""
                fill
                sizes="36px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </Link>

            <nav className="hidden items-center sm:flex" aria-label="Primary">
              {nav.map((item) => {
                const active =
                  item.href === "/work"
                    ? pathname.startsWith("/work")
                    : pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3.5 py-2 text-[0.8125rem] font-medium transition-colors ${
                      active
                        ? "bg-ink text-bg"
                        : "text-muted hover:bg-bg hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: email, theme, menu */}
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${site.email}`}
              className="hidden items-center gap-2 rounded-full border border-line/80 bg-surface/80 py-2.5 pl-3.5 pr-4 text-[0.8125rem] font-medium text-ink shadow-[0_12px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-colors hover:border-ink/20 md:inline-flex"
            >
              <MailIcon className="h-4 w-4 text-accent" />
              {site.email}
            </a>

            <ThemeToggle className="border-line/80 bg-surface/80 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl" />

            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line/80 bg-surface/80 text-ink shadow-[0_12px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-px w-4 bg-ink transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-4 bg-ink transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-bg/97 px-5 pb-10 pt-28 backdrop-blur-xl sm:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {[
              { label: "Home", href: "/" },
              { label: "All Projects", href: "/work" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-5 display-md text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-3 pt-10">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center justify-center gap-2 rounded-full bg-accent-deep px-5 py-3.5 text-sm font-semibold text-on-accent"
            >
              <MailIcon className="h-4 w-4" />
              {site.email}
            </a>
            <a
              href={site.resume}
              download
              onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded-full border border-line bg-surface px-5 py-3.5 text-sm font-medium text-ink"
            >
              Download résumé ↓
            </a>
          </div>
        </div>
      )}
    </>
  );
}
