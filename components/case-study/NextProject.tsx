import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";

export function NextProject({ study }: { study: CaseStudy }) {
  const theme = getProjectTheme(study.meta.slug);

  return (
    <section className="shell-wide">
      <div className="border-t border-line pt-8">
        <p className="text-sm text-muted">Next case study</p>

        <Link
          href={`/work/${study.meta.slug}`}
          className="group mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_22rem] md:items-center md:gap-12"
        >
          <div>
            <h2 className="display-lg text-ink transition-colors group-hover:text-accent-deep">
              {study.meta.title}
            </h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              {study.meta.summary}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink">
              Read the case study
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </span>
          </div>

          <div
            className="aspect-[16/9] overflow-hidden rounded-[1.5rem] shadow-[0_30px_70px_-40px_rgba(0,0,0,0.5)]"
            style={{ backgroundColor: theme.panel }}
          >
            {study.meta.cover ? (
              <Image
                src={study.meta.cover}
                alt=""
                width={1600}
                height={889}
                sizes="(max-width: 768px) 100vw, 352px"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : null}
          </div>
        </Link>
      </div>
    </section>
  );
}
