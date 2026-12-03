import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

/**
 * Each project is set as a plate and a specimen: a caption column that
 * carries the argument, and the interface itself running off the edge.
 */
export function ProjectPanel({ study }: { study: CaseStudyMeta }) {
  const theme = getProjectTheme(study.slug);
  const visual =
    theme.detail ??
    (study.cover
      ? { src: study.cover, width: 1600, height: 889 }
      : { src: "", width: 1600, height: 889 });

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`Read the ${study.title} case study`}
      className="group relative block overflow-hidden rounded-[1.75rem] md:rounded-[2.25rem]"
      style={{ backgroundColor: theme.panel, color: theme.ink }}
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
      />

      <div className="relative grid lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]">
        <div className="flex flex-col p-6 md:p-9 lg:border-r lg:border-white/15 lg:p-10">
          <div>
            <p className="text-sm" style={{ color: theme.soft }}>
              {study.domain.replace(" · ", ", ")}
            </p>
            <h3 className="mt-2 display-lg" style={{ color: theme.ink }}>
              {study.title}
            </h3>
            <p
              className="mt-4 max-w-md text-[0.9375rem] leading-relaxed"
              style={{ color: theme.soft }}
            >
              {study.summary}
            </p>

            <span
              aria-hidden
              className="mt-7 block h-[3px] w-10 bg-accent-deep"
            />
            <p
              className="mt-4 max-w-md text-[0.9375rem] font-medium leading-relaxed"
              style={{ color: theme.ink }}
            >
              {study.outcome}
            </p>
          </div>

          <span className="mt-8 inline-block w-fit border-b border-current pb-1 text-sm font-semibold">
            Read the case study
          </span>
        </div>

        <div className="relative flex items-end justify-end">
          {visual.src ? (
            <Image
              src={visual.src}
              alt={`${study.title} interface screens`}
              width={visual.width}
              height={visual.height}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.015]"
            />
          ) : null}
        </div>
      </div>
    </Link>
  );
}
