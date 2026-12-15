import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { education, resume, site } from "@/lib/site";
import { ToolTile } from "@/components/site/ToolIcon";

export const metadata: Metadata = {
  title: "Resume",
  description: `${site.name} — ${site.role}. Full résumé: summary, project-level experience, core skills, tools and education, with the PDF available to download.`,
};

function SectionRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-line/60 py-8 first:border-t-0 md:grid-cols-[11.5rem_minmax(0,1fr)] md:gap-10">
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-accent">
        {label}
      </p>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <section className="shell pb-12 pt-6 md:pb-20 md:pt-10">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/#about"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
        >
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          >
            ←
          </span>
          Back
        </Link>

        <a
          href={site.resume}
          download
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
        >
          Open PDF
          <span
            aria-hidden
            className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </div>

      <h1 className="mt-9 display-xl text-ink">Resume</h1>

      <article className="glass-strong mt-7 rounded-[2rem] p-6 md:mt-9 md:rounded-[2.5rem] md:p-12">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
          <div>
            <h2 className="display-md text-ink">{site.name}</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {resume.headline}
            </p>
          </div>

          <div className="space-y-1 text-sm text-muted sm:text-right">
            <p>{site.location}</p>
            <p>
              <a
                href={`tel:${site.phoneHref}`}
                className="transition-colors duration-300 hover:text-ink"
              >
                {site.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors duration-300 hover:text-ink"
              >
                {site.email}
              </a>
            </p>
            <p className="flex flex-wrap gap-x-3 gap-y-1 pt-1 sm:justify-end">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-ink"
              >
                LinkedIn
              </a>
              <Link
                href="/"
                className="underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-ink"
              >
                Portfolio
              </Link>
            </p>
          </div>
        </header>

        <div className="mt-8 md:mt-10">
          <SectionRow label="Summary">
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
              {resume.summary}
            </p>
          </SectionRow>

          <SectionRow label="Experience">
            <div className="space-y-9">
              {resume.experience.map((job) => (
                <div key={job.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-[0.9375rem] font-semibold text-ink">
                      {job.role} <span className="font-normal text-muted">|</span>{" "}
                      <span className="font-medium text-accent">{job.company}</span>
                    </h3>
                    <p className="text-xs tabular-nums text-muted">{job.period}</p>
                  </div>

                  <div className="mt-4 space-y-4">
                    {job.projects.map((project, index) => (
                      <div key={project.name ?? `project-${index}`}>
                        {project.name && (
                          <p className="text-sm font-semibold text-ink">
                            {project.name}
                            {project.context && (
                              <span className="font-normal text-muted">
                                {" "}
                                | {project.context}
                              </span>
                            )}
                          </p>
                        )}

                        <ul className="mt-2 space-y-1.5">
                          {project.bullets.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2.5 text-sm leading-relaxed text-muted"
                            >
                              <span
                                aria-hidden
                                className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-muted/50"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionRow>

          <SectionRow label="Core skills">
            <div className="space-y-3">
              {resume.skills.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
                >
                  <p className="text-sm font-medium text-ink">{group.label}</p>
                  <p className="text-sm leading-relaxed text-muted">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </SectionRow>

          <SectionRow label="Tools & technical skills">
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {resume.tools.map((tool) => (
                <ToolTile key={tool} name={tool} />
              ))}
            </ul>
          </SectionRow>

          <SectionRow label="Education">
            <div>
              <p className="text-[0.9375rem] font-semibold text-ink">
                {education.degree}
              </p>
              <p className="mt-1 text-sm text-muted">{education.school}</p>
              <p className="mt-1 text-xs tabular-nums text-muted">
                {education.period}
              </p>
            </div>
          </SectionRow>
        </div>
      </article>

      <p className="mt-6 text-xs text-muted">
        Same content as the PDF —{" "}
        <a
          href={site.resume}
          download
          className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
        >
          download the résumé
        </a>
        .
      </p>
    </section>
  );
}
