import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/content";

export function NextProject({ study }: { study: CaseStudy }) {
  return (
    <section className="border-t border-line">
      <div className="shell py-14 md:py-20">
        <p className="eyebrow">Next case study</p>
        <Link
          href={`/work/${study.meta.slug}`}
          className="group mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="eyebrow">{study.meta.domain}</p>
            <h2 className="mt-2 display-lg text-ink transition-colors group-hover:text-accent">
              {study.meta.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              {study.meta.summary}
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl border border-line sm:w-56">
            {study.meta.cover ? (
              <Image
                src={study.meta.cover}
                alt=""
                fill
                sizes="224px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : null}
          </div>
        </Link>
      </div>
    </section>
  );
}
