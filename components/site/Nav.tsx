"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site, type SectionId } from "@/lib/site";
import { NavEmail } from "@/components/site/NavEmail";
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
  const [active, setActive] = useState<SectionId>("home");
  const pathname = usePathname();
  const isHome = pathname === "/";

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

  /* Scroll spy — keep the active pill in sync with the section in view. */
  useEffect(() => {
    if (!isHome) {
      setActive(pathname.startsWith("/work") ? "work" : "home");
      return;
    }

    const update = () => {
      const probe = window.scrollY + 180;
      let current: SectionId = "home";

      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) current = item.id;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16
      ) {
        current = "contact";
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome, pathname]);

  /* Deep links like /#about should land on the section, not the top. */
  useEffect(() => {
    if (!isHome) return;

    const hash = window.location.hash.slice(1);
    if (!nav.some((item) => item.id === hash)) return;

    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: "start" });
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [isHome]);

  /* Back/forward and plain anchor links should move between sections. */
  useEffect(() => {
    if (!isHome) return;

    const onHashChange = () => {
      const id = (window.location.hash.slice(1) || "home") as SectionId;
      if (!nav.some((item) => item.id === id)) return;

      const el = document.getElementById(id);
      if (!el) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      setActive(id);
    };

    window.addEventListener("popstate", onHashChange);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("popstate", onHashChange);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [isHome]);

  function goToSection(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    setOpen(false);
    if (!isHome) return;

    event.preventDefault();

    const el = document.getElementById(id);
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", `#${id}`);
    setActive(id);
  }

  function isActive(id: SectionId) {
    if (isHome) return active === id;
    return id === "work" && pathname.startsWith("/work");
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 pt-3 transition-all duration-300 md:pt-4 ${
          scrolled ? "pb-2" : "pb-0"
        }`}
      >
        <div className="shell flex items-center justify-between gap-3">
          {/* Left capsule: profile + section links */}
          <div className="glass-strong flex items-center gap-1 rounded-full p-1.5">
            <Link
              href="/#home"
              onClick={(event) => goToSection(event, "home")}
              aria-label="Profile — back to home"
              className="group relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 transition-all duration-300 hover:scale-105 hover:ring-accent-deep/40 dark:ring-white/15"
            >
              <Image
                src="/portrait.jpg"
                alt=""
                fill
                sizes="40px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </Link>

            <nav className="hidden items-center sm:flex" aria-label="Primary">
              {nav.map((item) => {
                const current = isActive(item.id);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(event) => goToSection(event, item.id)}
                    aria-current={current ? "page" : undefined}
                    className={`nav-link relative rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                      current
                        ? "bg-ink text-bg shadow-[0_10px_24px_-16px_rgba(0,0,0,0.8)]"
                        : "text-muted hover:-translate-y-0.5 hover:bg-surface/70 hover:text-ink"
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
            <NavEmail email={site.email} />

            <ThemeToggle className="glass-strong hover-lift" />

            <button
              type="button"
              className="glass-strong hover-lift flex h-10 w-10 items-center justify-center rounded-full text-ink hover:border-ink/30 sm:hidden"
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
          className="fixed inset-0 z-40 flex flex-col bg-bg/85 px-5 pb-10 pt-28 backdrop-blur-2xl sm:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => {
              const current = isActive(item.id);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(event) => goToSection(event, item.id)}
                  aria-current={current ? "page" : undefined}
                  className={`border-b border-line/70 py-5 display-md transition-all duration-300 ${
                    current
                      ? "text-accent"
                      : "text-ink hover:translate-x-1 hover:text-accent-deep"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-3 pt-10">
            <a
              href={`mailto:${site.email}`}
              className="hover-lift flex items-center justify-center gap-2 rounded-full bg-accent-deep px-5 py-3.5 text-sm font-semibold text-on-accent"
            >
              <MailIcon className="h-4 w-4" />
              {site.email}
            </a>
            <a
              href={site.resume}
              download
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent-deep"
            >
              Download résumé ↓
            </a>
          </div>
        </div>
      )}
    </>
  );
}
