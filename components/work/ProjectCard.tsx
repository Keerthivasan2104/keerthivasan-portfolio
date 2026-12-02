import Image from "next/image";
import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";

export function ProjectCard({
  study,
  index,
}: {
  study: CaseStudyMeta;
  index: number;
}) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex flex-col"
      aria-label={`Read the ${study.title} case study`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
        {study.cover ? (
          <Image
            src={study.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
        <span className="absolute left-4 top-4 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[0.65rem] tracking-wider text-white backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{study.domain}</p>
          <h3 className="mt-2 display-md text-ink transition-colors group-hover:text-accent">
            {study.title}
          </h3>
        </div>
        <span
          aria-hidden
          className="mt-1 text-lg text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
        >
          ↗
        </span>
      </div>

      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
        {study.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {study.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </Link>
  );
}
