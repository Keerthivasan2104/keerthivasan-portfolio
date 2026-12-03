import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCaseStudies, getCaseStudy, getNextCaseStudy } from "@/lib/content";
import { getProjectTheme } from "@/lib/project-theme";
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
  const theme = getProjectTheme(study.meta.slug);

  return (
    <article>
      <header className="shell pt-4 md:pt-6">
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 py-9 md:rounded-[2.5rem] md:px-12 md:py-14"
          style={{ backgroundColor: theme.panel, color: theme.ink }}
        >
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

          <div className="relative">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: theme.soft }}
            >
              <span aria-hidden>←</span> All projects
            </Link>

            <p
              className="mt-10 text-sm"
              style={{ color: theme.soft }}
            >
              {study.meta.domain.replace(" · ", ", ")}
              {study.meta.year ? `, ${study.meta.year}` : ""}
            </p>

            <h1 className="mt-4 max-w-4xl display-xl" style={{ color: theme.ink }}>
              {study.meta.title}
            </h1>

            <p
              className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed md:text-lg"
              style={{ color: theme.soft }}
            >
              {study.meta.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {study.meta.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1 text-[0.6875rem] font-medium"
                  style={{
                    borderColor: "rgba(255,255,255,0.24)",
                    color: theme.ink,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] md:mt-12 md:rounded-3xl">
              {study.meta.cover ? (
                <Image
                  src={study.meta.cover}
                  alt={`${study.meta.title} cover`}
                  width={1600}
                  height={889}
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="h-auto w-full"
                />
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="shell mt-12 grid gap-12 md:mt-16 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-16">
        <aside className="md:sticky md:top-28 md:self-start">
          <div className="border-y border-line py-5">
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

          <div className="mt-6 border-t border-line pt-5">
            <span aria-hidden className="block h-[3px] w-8 bg-accent-deep" />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Want the full walkthrough? I&rsquo;m happy to talk through the
              decisions behind this project.
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                `Question about ${study.meta.title}`,
              )}`}
              className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4 decoration-transparent transition-colors hover:decoration-current"
            >
              Ask me about it
            </a>
          </div>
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
