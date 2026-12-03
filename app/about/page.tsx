import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, experience, site, skillGroups, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";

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

export default function AboutPage() {
  return (
    <>
      <section className="shell pt-12 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.25fr_20rem] md:gap-16">
          <div>
            <AvailabilityBadge />
            <h1 className="mt-7 display-xl text-ink">
              A designer who likes the messy part.
            </h1>

            <div className="mt-8 max-w-xl space-y-5 text-[1.0625rem] leading-relaxed text-muted">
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

          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-accent-soft ring-1 ring-black/5 dark:ring-white/10">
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
        <h2 className="display-lg text-ink">Where I&rsquo;ve worked.</h2>

        <div className="mt-10 border-t border-line md:mt-14">
          {experience.map((job) => (
            <div
              key={job.company}
              className="grid gap-4 border-b border-line py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12 md:py-9"
            >
              <div>
                <p className="text-sm font-semibold text-ink">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {job.role}
                </h3>
                <p className="text-sm font-medium text-accent">{job.company}</p>
                <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">
                  {job.summary}
                </p>
                <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-muted"
                    >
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
        <h2 className="display-lg text-ink">What I bring to a team.</h2>

        <div className="mt-10 grid gap-x-14 gap-y-10 md:mt-12 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <div key={group.title} className="border-t border-line pt-6">
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {group.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {skillBlurbs[i]}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-body">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Tools + education */}
      <section className="shell pb-16 md:pb-24">
        <div className="grid gap-x-14 gap-y-10 border-t border-line pt-6 md:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-ink">
              Daily drivers
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {tools.join(", ")}
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold tracking-tight text-ink">
              {education.degree}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {education.school}, {education.period}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              A business foundation that turned out to be an advantage: I read a
              product problem as a business problem first, and I can hold my own in
              conversations about cost, operations, and trade-offs.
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
              I&rsquo;m open to full-time roles and select freelance projects. Tell
              me what you&rsquo;re building.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center rounded-full bg-accent-deep px-6 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-[#ff6f3c]"
              >
                Email me
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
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
