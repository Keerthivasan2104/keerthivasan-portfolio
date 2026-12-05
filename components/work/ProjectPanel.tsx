import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

export function ProjectPanel({
  study,
  index,
}: {
  study: CaseStudyMeta;
  index: number;
}) {
  const theme = getProjectTheme(study.slug);
  const visual =
    (study.cover
      ? { src: study.cover, width: 1600, height: 889 }
      : theme.detail) ?? { src: "", width: 1600, height: 889 };
  const isWide = visual.width / visual.height > 1.4;

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`Read the ${study.title} case study`}
      className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.35)] hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.5)] md:rounded-[2.5rem] md:p-10 lg:p-12"
      style={{ backgroundColor: theme.panel, color: theme.ink }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <div className="relative flex-1">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p
              className="font-mono text-[0.6875rem] uppercase tracking-[0.18em]"
              style={{ color: theme.soft }}
            >
              {String(index + 1).padStart(2, "0")} — {study.domain}
            </p>
            <h3 className="mt-3 max-w-2xl display-lg" style={{ color: theme.ink }}>
              {study.title}
            </h3>
          </div>

          <span
            className="hidden rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-sm md:inline-flex"
            style={{ color: theme.ink }}
          >
            Case study ↗
          </span>
        </div>

        <div className="relative mt-10 md:mt-14">
          <div className="mx-auto w-fit max-w-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.97] p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] md:rounded-3xl md:p-4">
            {visual.src ? (
              <Image
                src={visual.src}
                alt={`${study.title} project thumbnail`}
                width={visual.width}
                height={visual.height}
                sizes="(max-width: 768px) 100vw, 1200px"
                className={`h-auto w-full rounded-xl ${
                  isWide ? "" : "max-w-2xl"
                } transition-transform duration-[1.2s] ease-out group-hover:scale-[1.015]`}
              />
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl min-w-0">
            <p
              className="text-sm leading-relaxed md:text-[0.9375rem]"
              style={{ color: theme.soft }}
            >
              {study.summary}
            </p>
            <p className="mt-3 text-sm font-medium" style={{ color: theme.ink }}>
              {study.outcome}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[0.6875rem] font-medium"
                  style={{
                    borderColor: "rgba(255,255,255,0.22)",
                    color: theme.ink,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b0b0c] transition-transform duration-300 group-hover:-translate-y-0.5">
            View case study
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              ↗
            </span>
          </span>
        </div>
      </div>

      <div
        aria-hidden
        className="marquee relative mt-10 -mx-6 overflow-hidden border-t border-white/15 pt-5 md:-mx-10 lg:-mx-12"
      >
        <div className="marquee-track">
          {[...theme.strip, ...theme.strip].map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="flex shrink-0 items-center gap-8 pr-8 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap"
              style={{ color: theme.soft }}
            >
              {word}
              <span aria-hidden className="h-1 w-1 rounded-full bg-current" />
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
