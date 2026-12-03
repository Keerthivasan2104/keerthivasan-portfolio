import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";
import { Tag } from "@/components/ui/Tag";

export function ProjectCard({
  study,
  index,
}: {
  study: CaseStudyMeta;
  index: number;
}) {
  const theme = getProjectTheme(study.slug);

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`Read the ${study.title} case study`}
      className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-38px_rgba(0,0,0,0.45)]"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ backgroundColor: theme.panel }}
      >
        {study.cover ? (
          <Image
            src={study.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : null}

        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4">
          <span className="rounded-full bg-black/30 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-black backdrop-blur-sm">
            {study.domain}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display-md text-ink transition-colors group-hover:text-accent">
            {study.title}
          </h3>
          <span
            aria-hidden
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-sm text-muted transition-all duration-300 group-hover:border-accent-deep group-hover:bg-accent-deep group-hover:text-on-accent"
          >
            ↗
          </span>
        </div>

        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          {study.summary}
        </p>

        <p className="mt-3 text-sm font-medium text-ink">{study.outcome}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {study.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
