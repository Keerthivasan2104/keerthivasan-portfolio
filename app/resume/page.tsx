import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  education,
  experience,
  resumeSkills,
  resumeSummary,
  site,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `${site.name} — ${site.role}. Experience, skills and education in one page, with the PDF résumé available to download.`,
};

function SectionRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-line/60 py-8 first:border-t-0 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-accent">
        {label}
      </p>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <section className="shell pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/#home"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
        >
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          >
            ←
          </span>
          Home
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
            <p className="mt-2 text-sm text-muted">{site.role}</p>
          </div>

          <div className="space-y-1 text-sm text-muted sm:text-right">
            <p>{site.location}</p>
            <p>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors duration-300 hover:text-ink"
              >
                {site.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${site.phoneHref}`}
                className="transition-colors duration-300 hover:text-ink"
              >
                {site.phone}
              </a>
            </p>
          </div>
        </header>

        <div className="mt-8 md:mt-10">
          <SectionRow label="Summary">
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
              {resumeSummary}
            </p>
          </SectionRow>

          <SectionRow label="Experience">
            <div className="space-y-7">
              {experience.map((job) => (
                <div key={job.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-[0.9375rem] font-semibold text-ink">
                      {job.role} <span className="font-normal text-muted">·</span>{" "}
                      <span className="font-medium text-accent">{job.company}</span>
                    </h3>
                    <p className="text-xs tabular-nums text-muted">{job.period}</p>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {job.highlights.map((item) => (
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
          </SectionRow>

          <SectionRow label="Skills">
            <div className="space-y-3">
              {resumeSkills.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6"
                >
                  <p className="text-sm font-medium text-ink">{group.label}</p>
                  <p className="text-sm leading-relaxed text-muted">
                    {group.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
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
        Prefer the PDF?{" "}
        <a
          href={site.resume}
          download
          className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
        >
          Download the résumé
        </a>
        .
      </p>
    </section>
  );
}
