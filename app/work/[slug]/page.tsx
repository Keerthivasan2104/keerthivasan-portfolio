import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllCaseStudies, getCaseStudy, getNextCaseStudy } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";
import { site } from "@/lib/site";
import { MetaGrid } from "@/components/case-study/MetaGrid";
import { Mdx } from "@/components/case-study/Mdx";
import { NextProject } from "@/components/case-study/NextProject";
import { IotCaseStudy } from "@/components/case-study/iot/IotCaseStudy";
import { SectionLink } from "@/components/site/SectionLink";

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

  if (study.meta.slug === "iot") {
    return <IotCaseStudy study={study.meta} next={next} />;
  }

  const theme = getProjectTheme(study.meta.slug);

  return (
    <article>
      <header className="shell pt-8 md:pt-12">
        <SectionLink
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>←</span> All projects
        </SectionLink>

        <p className="mt-9 text-sm text-muted">
          {study.meta.domain.replace(" · ", ", ")}
          {study.meta.year ? `, ${study.meta.year}` : ""}
        </p>

        <h1 className="mt-3 max-w-4xl display-xl text-ink">
          {study.meta.title}
        </h1>

        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted md:text-lg">
          {study.meta.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-[0.6875rem] font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="shell-wide mt-9 md:mt-12">
        <div
          className="overflow-hidden rounded-[1.5rem] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.55)] md:rounded-[2rem]"
          style={{ backgroundColor: theme.panel }}
        >
          {study.meta.cover ? (
            <Image
              src={study.meta.cover}
              alt={`${study.meta.title} cover`}
              width={1600}
              height={889}
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="h-auto w-full"
            />
          ) : null}
        </div>
      </div>

      <div className="shell mt-8 md:mt-10">
        <div className="border-t border-line pt-5">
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
        </div>
      </div>

      <div className="shell mt-12 md:mt-16">
        <div className="mx-auto max-w-4xl">
          <Mdx source={study.content} />
        </div>
      </div>

      <div className="shell mt-12 md:mt-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-sm leading-relaxed text-muted">
            Want the full walkthrough? I&rsquo;m happy to talk through the
            decisions behind this project.
          </p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              `Question about ${study.meta.title}`,
            )}`}
            className="shrink-0 text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Ask me about it
          </a>
        </div>
      </div>

      {next ? (
        <div className="mt-16 md:mt-24">
          <NextProject study={next} />
        </div>
      ) : null}
    </article>
  );
}
