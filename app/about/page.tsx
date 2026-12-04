import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, experience, site, skillGroups, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "UI/UX designer with 2+ years of experience simplifying role-based enterprise workflows across HRTech, healthcare IoT, and retail.",
};

const skillBlurbs = [
  "Research, requirements, flows and information architecture — the thinking that happens before the pixels.",
  "High-fidelity interfaces, responsive layouts, and the component systems that keep them consistent.",
  "Usability testing, iteration, and developer handoff that survives contact with the build.",
  "HRTech, SaaS, healthcare IoT, and retail — complex, role-based products with real consequences.",
];

const skillIcons = [
  <svg key="research" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="h-5 w-5">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>,
  <svg key="ui" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17" />
    <path d="M8 13h5" />
  </svg>,
  <svg key="testing" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M4.5 12.5 9 17l10.5-10" />
  </svg>,
  <svg key="context" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z" />
    <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
  </svg>,
];

export default function AboutPage() {
  return (
    <>
      <section className="shell pt-8 md:pt-12">
        <div className="grid gap-12 md:grid-cols-[1.25fr_20rem] md:gap-16">
          <div>
            <AvailabilityBadge />
            <h1 className="mt-6 display-xl text-ink">
              A designer who likes the messy part.
            </h1>

            <div className="mt-7 max-w-xl space-y-5 text-[1.0625rem] leading-relaxed text-muted">
              <p>
                I&rsquo;m Keerthivasan, a UI/UX designer based in {site.location}.
                I work on enterprise products — the kind with five user roles, a
                dozen states, and no room for a confusing screen.
              </p>
              <p>
                I came to design through a business degree rather than an art
                school. That shapes how I work: I start with the problem, the
                numbers, and the people who have to live with the software, then
                open Figma. It also means I&rsquo;m comfortable in rooms where
                everyone wants something different and someone has to make the
                trade-off explicit.
              </p>
              <p>
                Over the last two years I&rsquo;ve designed sensor monitoring for
                500+ hospital devices, an employee management platform covering
                attendance through payroll, and a point-of-sale system running
                across multiple retail branches. Different industries, same job:
                take something complicated and make it feel obvious.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.resume} download>
                Download résumé
              </Button>
              <Button href="/contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent-soft shadow-[0_30px_70px_-40px_rgba(0,0,0,0.5)] ring-1 ring-black/5 dark:ring-white/10">
            <Image
              src="/portrait.jpg"
              alt="Keerthivasan Annadurai, UI/UX designer"
              width={1200}
              height={1500}
              priority
              sizes="(min-width: 768px) 20rem, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="shell py-16 md:py-24">
        <h2 className="display-xl text-ink">Where I&rsquo;ve worked.</h2>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-surface md:mt-12">
          {experience.map((job, i) => (
            <div
              key={job.company}
              className={`grid gap-5 px-5 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:px-8 md:py-9 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-ink">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">{job.role}</h3>
                <p className="text-sm font-medium text-accent">{job.company}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {job.summary}
                </p>
                <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <span aria-hidden className="text-accent">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="shell pb-16 md:pb-24">
        <h2 className="display-xl text-ink">What I bring to a team.</h2>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-surface md:mt-12">
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              className={`flex flex-col gap-4 px-5 py-6 md:flex-row md:gap-8 md:px-8 md:py-7 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                {skillIcons[i]}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">
                  {group.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  {skillBlurbs[i]}
                </p>
                <p className="mt-2 text-sm text-body/80">
                  {group.items.join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools + education */}
      <section className="shell pb-16 md:pb-24">
        <div className="grid gap-x-14 gap-y-10 border-t border-line pt-6 md:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold text-ink">Daily drivers</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {tools.join(", ")}
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-ink">
              {education.degree}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {education.school}, {education.period}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              A business foundation that turned out to be an advantage: I read a
              product problem as a business problem first, and I can hold my own
              in conversations about cost, operations, and trade-offs.
            </p>
          </div>
        </div>
      </section>

      <section className="shell pb-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0a0b] px-6 py-14 text-white md:rounded-[2.5rem] md:px-12 md:py-16">
          <div
            aria-hidden
            className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
          />
          <div className="relative">
            <h2 className="max-w-2xl display-lg text-white">
              Looking for a designer who can handle complexity?
            </h2>
            <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-white/60">
              I&rsquo;m open to full-time roles and select freelance projects.
              Tell me what you&rsquo;re building.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center rounded-full bg-accent-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#f04f14]"
              >
                Email me
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-white/10 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
              >
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
