"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type SectionLinkProps = {
  sectionId?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
    href: string;
  };

/**
 * A Next Link that smooth-scrolls when it points at a section on the
 * single-page home. From case-study pages it falls back to normal navigation,
 * and the home page then handles the hash on mount.
 */
export function SectionLink({
  href,
  sectionId,
  children,
  ...rest
}: SectionLinkProps) {
  const pathname = usePathname();
  const id = sectionId ?? href.split("#")[1] ?? "";

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/" || !id) return;

    const el = document.getElementById(id);
    if (!el) return;

    event.preventDefault();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", `#${id}`);
  }

  return (
    <Link href={href} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
