import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

export function ProjectPanel({
  study,
  index,
  tabIndex,
}: {
  study: CaseStudyMeta;
  index: number;
  tabIndex?: number;
}) {
  const theme = getProjectTheme(study.slug);
  const visual =
    (study.cover
      ? { src: study.cover, width: 1600, height: 889 }
      : theme.detail) ?? { src: "", width: 1600, height: 889 };

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`Read the ${study.title} case study`}
      tabIndex={tabIndex}
      className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-5 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.35)] hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.5)] md:rounded-[2.5rem] md:p-7 lg:p-8"
      style={{ backgroundColor: theme.panel, color: theme.ink }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p
            className="font-mono text-[0.6875rem] uppercase tracking-[0.18em]"
            style={{ color: theme.soft }}
          >
            {String(index + 1).padStart(2, "0")} — {study.domain}
          </p>
          <h3
            className="mt-3 max-w-2xl display-lg"
            style={{ color: theme.ink }}
          >
            {study.title}
          </h3>
        </div>

        <span
          aria-hidden
          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:h-10 md:w-10"
          style={{ color: theme.ink }}
        >
          ↗
        </span>
      </div>

      <div className="relative mt-5 md:mt-6">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.97] p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] md:rounded-3xl md:p-3">
          {visual.src ? (
            <div className="relative overflow-hidden rounded-xl md:rounded-2xl">
              <Image
                src={visual.src}
                alt={`${study.title} project thumbnail`}
                width={visual.width}
                height={visual.height}
                sizes="(max-width: 768px) 86vw, (max-width: 1024px) 70vw, 44rem"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
              />
            </div>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
