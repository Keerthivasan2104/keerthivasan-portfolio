import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCaseStudies, getCaseStudy, getNextCaseStudy } from "@/lib/content";
import { site } from "@/lib/site";
import { MetaGrid } from "@/components/case-study/MetaGrid";
import { Mdx } from "@/components/case-study/Mdx";
import { NextProject } from "@/components/case-study/NextProject";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.meta.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.meta.title,
    description: study.meta.summary,
    openGraph: {
      title: study.meta.title,
      description: study.meta.summary,
      type: "article",
      images: study.meta.cover ? [{ url: study.meta.cover }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = getNextCaseStudy(slug);

  return (
    <article>
      <header className="shell pt-12 md:pt-20">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>←</span> All work
        </Link>

        <p className="eyebrow mt-10">{study.meta.domain}</p>
        <h1 className="mt-3 max-w-4xl display-xl text-ink">{study.meta.title}</h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
          {study.meta.summary}
        </p>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-surface">
          {study.meta.cover ? (
            <Image
              src={study.meta.cover}
              alt={`${study.meta.title} cover`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          ) : null}
        </div>
      </header>

      <div className="shell mt-14 grid gap-12 md:mt-20 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-16">
        <aside className="md:sticky md:top-28 md:self-start">
          <MetaGrid
            items={[
              { label: "Client", value: study.meta.client },
              { label: "Role", value: study.meta.role },
              { label: "Timeline", value: study.meta.timeline },
              { label: "Team", value: study.meta.team },
              { label: "Platform", value: study.meta.platform },
              { label: "Year", value: study.meta.year },
            ]}
          />

          <div className="mt-8 rule" />

          <p className="mt-6 text-sm leading-relaxed text-muted">
            Want the full walkthrough? I&rsquo;m happy to talk through the decisions
            behind this project.
          </p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              `Question about ${study.meta.title}`,
            )}`}
            className="mt-3 inline-block text-sm text-accent underline-offset-4 hover:underline"
          >
            Ask me about it →
          </a>
        </aside>

        <div className="min-w-0">
          <Mdx source={study.content} />
        </div>
      </div>

      {next ? (
        <div className="mt-20 md:mt-28">
          <NextProject study={next} />
        </div>
      ) : null}
    </article>
  );
}
