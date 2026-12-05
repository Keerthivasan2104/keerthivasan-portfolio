import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

export function ProjectCard({ study }: { study: CaseStudyMeta }) {
  const theme = getProjectTheme(study.slug);

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`Read the ${study.title} case study`}
      className="hover-lift group block"
    >
      <div
        className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] shadow-[0_30px_70px_-40px_rgba(0,0,0,0.5)]"
        style={{ backgroundColor: theme.panel }}
      >
        {study.cover ? (
          <Image
            src={study.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}

        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.6875rem] font-semibold tracking-wide text-black backdrop-blur-sm">
          {study.domain}
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="display-md text-ink transition-colors group-hover:text-accent-deep">
            {study.title}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {study.summary}
          </p>
        </div>

        <span
          aria-hidden
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-sm text-muted transition-colors duration-300 group-hover:border-accent-deep group-hover:bg-accent-deep group-hover:text-on-accent"
        >
          ↗
        </span>
      </div>
    </Link>
  );
}
