import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

export function NextProject({ study }: { study: CaseStudy }) {
  const theme = getProjectTheme(study.meta.slug);

  return (
    <section className="shell-wide">
      <Link
        href={`/work/${study.meta.slug}`}
        className="group relative block overflow-hidden rounded-[2rem] p-7 transition-shadow duration-500 md:rounded-[2.5rem] md:p-12"
        style={{ backgroundColor: theme.panel, color: theme.ink }}
      >
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em]"
              style={{ color: theme.soft }}
            >
              Next case study
            </p>
            <h2 className="mt-3 display-lg" style={{ color: theme.ink }}>
              {study.meta.title}
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: theme.soft }}
            >
              {study.meta.summary}
            </p>
            <span
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b0b0c] transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              Read the case study
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </span>
          </div>

          <div className="w-full shrink-0 overflow-hidden rounded-2xl border border-white/15 md:w-72">
            {study.meta.cover ? (
              <Image
                src={study.meta.cover}
                alt=""
                width={1600}
                height={889}
                sizes="288px"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
              />
            ) : null}
          </div>
        </div>
      </Link>
    </section>
  );
}
