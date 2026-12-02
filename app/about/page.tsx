import type { Metadata } from "next";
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
      <section className="shell pt-14 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.25fr_20rem] md:gap-16">
          <div>
            <Reveal>
              <AvailabilityBadge />
              <h1 className="mt-6 display-xl text-ink">
                A designer who likes the <em className="italic text-accent">messy part</em>.
              </h1>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 max-w-xl space-y-5 text-[1.0625rem] leading-relaxed text-muted">
                <p>
                  I&rsquo;m Keerthivasan, a UI/UX designer based in {site.location}. I
                  work on enterprise products — the kind with five user roles, a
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
                </Button>
                <Button href="/contact" variant="secondary">
                  Get in touch
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-accent-soft">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#ffffff,transparent_65%)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-[5.5rem] leading-none text-accent/80">
                  KA
                </span>
                <span className="eyebrow mt-3">Keerthivasan Annadurai</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="shell py-16 md:py-24">
        <Reveal>
          <SectionHeading eyebrow="Experience" title="Where I've worked." />
        </Reveal>

        <div className="mt-10 md:mt-14">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 80}>
              <div className="grid gap-4 border-t border-line py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
                <div>
                  <p className="text-sm font-medium text-ink">{job.period}</p>
                  <p className="mt-1 text-xs text-muted">{job.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-ink">{job.role}</h3>
                  <p className="text-sm text-accent">{job.company}</p>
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
          <div className="border-t border-line" />
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-line bg-surface/50 py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Capabilities"
              title="What I bring to a team."
            />
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-14 md:grid-cols-2">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 60} className="bg-bg">
                <div className="h-full px-6 py-7">
                  <h3 className="text-sm font-medium text-ink">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools + education */}
      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="eyebrow">Tools</p>
            <h2 className="mt-3 display-md text-ink">Daily drivers</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="eyebrow">Education</p>
            <h2 className="mt-3 display-md text-ink">{education.degree}</h2>
            <p className="mt-2 text-sm text-muted">
              {education.school} · {education.period}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              A business foundation that turned out to be an advantage: I read a
              product problem as a business problem first, and I can hold my own in
              conversations about cost, operations, and trade-offs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="shell pb-8">
        <Reveal>
          <div className="rounded-3xl border border-line bg-surface px-6 py-12 text-center md:px-12 md:py-16">
            <h2 className="mx-auto max-w-xl display-lg text-ink">
              Looking for a designer who can handle complexity?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
              I&rsquo;m open to full-time roles and select freelance projects. Tell me
              what you&rsquo;re building.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button href={`mailto:${site.email}`}>Email me</Button>
              <Button href="/contact" variant="secondary">
                Contact page
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
