import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, experience, site, skillGroups, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "About",
  description:
    "UI/UX designer with 2+ years of experience simplifying role-based enterprise workflows across HRTech, healthcare IoT, and retail.",
};

export default function AboutPage() {
  return (
    <>
      <section className="shell pt-12 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.25fr_20rem] md:gap-16">
          <div>
            <Reveal>
              <AvailabilityBadge />
              <p className="eyebrow mt-7">About me</p>
              <h1 className="mt-4 display-xl text-ink">
                A designer who likes the messy part.
              </h1>
            </Reveal>

            <Reveal delay={100}>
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
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={site.resume} download>
                  Download résumé
                  <span aria-hidden>↓</span>
                </Button>
                <Button href="/contact" variant="secondary">
                  Get in touch
                  <span aria-hidden>↗</span>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent-soft ring-1 ring-black/5 dark:ring-white/10">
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
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="shell py-16 md:py-24">
        <Reveal>
          <SectionHeading eyebrow="Experience" title="Where I've worked." />
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-14">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 80}>
              <div className="grid gap-6 rounded-[1.75rem] border border-line bg-surface p-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 md:p-8">
                <div>
                  <p className="text-sm font-semibold text-ink">{job.period}</p>
                  <p className="mt-1 text-xs text-muted">{job.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {job.role}
                  </h3>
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
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="shell pb-16 md:pb-24">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="What I bring to a team."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 60} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-7 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-accent-deep" />
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tools + education */}
      <section className="shell pb-16 md:pb-24">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-7 md:p-8">
              <p className="eyebrow">Tools</p>
              <h2 className="mt-3 display-md text-ink">Daily drivers</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-7 md:p-8">
              <p className="eyebrow">Education</p>
              <h2 className="mt-3 display-md text-ink">{education.degree}</h2>
              <p className="mt-2 text-sm text-muted">
                {education.school} · {education.period}
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                A business foundation that turned out to be an advantage: I read a
                product problem as a business problem first, and I can hold my own
                in conversations about cost, operations, and trade-offs.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell pb-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0a0b] px-6 py-14 text-white md:rounded-[2.5rem] md:px-12 md:py-16">
            <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
            <div className="relative">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/50">
                {site.availability}
              </p>
              <h2 className="mt-4 max-w-2xl display-lg text-white">
                Looking for a designer who can handle complexity?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
                I&rsquo;m open to full-time roles and select freelance projects.
                Tell me what you&rsquo;re building.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent-deep px-6 py-3.5 text-sm font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
                >
                  Email me
                  <span aria-hidden>↗</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Contact page
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
