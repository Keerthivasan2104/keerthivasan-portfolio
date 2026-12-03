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
      className="group grid gap-6 border-t border-line py-8 md:grid-cols-[1fr_20rem] md:gap-12 md:py-10"
    >
      <div className="order-2 flex flex-col md:order-1">
        <p className="text-sm text-muted">{study.domain.replace(" · ", ", ")}</p>
        <h2 className="mt-2 display-lg text-ink">{study.title}</h2>
        <p className="mt-4 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">
          {study.summary}
        </p>
        <p className="mt-3 max-w-[62ch] text-[0.9375rem] font-medium leading-relaxed text-ink">
          {study.outcome}
        </p>
        <span className="mt-6 inline-block w-fit border-b border-transparent pb-0.5 text-sm font-semibold text-accent transition-colors group-hover:border-current">
          Read the case study
        </span>
      </div>

      <div
        className="relative order-1 aspect-[16/9] overflow-hidden rounded-xl md:order-2"
        style={{ backgroundColor: theme.panel }}
      >
        {study.cover ? (
          <Image
            src={study.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
    </Link>
  );
}
