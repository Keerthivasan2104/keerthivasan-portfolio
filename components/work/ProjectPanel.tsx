import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

export function ProjectPanel({
  study,
  tabIndex,
}: {
  study: CaseStudyMeta;
  tabIndex?: number;
}) {
  const theme = getProjectTheme(study.slug);
  const visual =
    (study.cover
      ? { src: study.cover, width: 1600, height: 889 }
      : theme.detail) ?? { src: "", width: 1600, height: 889 };

  const pills = [...study.tags, study.role, study.year].filter(Boolean);

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`Read the ${study.title} case study`}
      tabIndex={tabIndex}
      className="group flex h-full flex-col"
    >
      <div
        className="relative overflow-hidden rounded-[1.5rem] border-[9px] shadow-[0_24px_60px_-38px_rgba(0,0,0,0.5)] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)] md:rounded-[1.75rem] md:border-[12px]"
        style={{ borderColor: theme.frame }}
      >
        <div
          className="relative aspect-[16/9]"
          style={{ backgroundColor: theme.frame }}
        >
          {visual.src ? (
            <Image
              src={visual.src}
              alt={`${study.title} project preview`}
              fill
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 40rem"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
            />
          ) : null}
        </div>
      </div>

      <h3 className="display-md mt-6 text-ink transition-colors group-hover:text-accent-deep">
        {study.title}
      </h3>

      <ul className="mt-4 flex flex-wrap gap-2">
        {pills.map((pill) => (
          <li
            key={pill}
            className="rounded-full bg-black/[0.055] px-3 py-1.5 text-[0.8125rem] font-medium text-body dark:bg-white/[0.07] dark:text-zinc-300"
          >
            {pill}
          </li>
        ))}
      </ul>

      <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
        {study.outcome || study.summary}
      </p>
    </Link>
  );
}
