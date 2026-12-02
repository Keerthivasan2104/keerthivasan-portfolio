import Link from "next/link";
import { getAllCaseStudies } from "@/lib/content";
import { site, processSteps, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { AnimatedBackdrop } from "@/components/visual/AnimatedBackdrop";
import { ProjectCard } from "@/components/work/ProjectCard";

export default function HomePage() {
  const studies = getAllCaseStudies();

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative isolate overflow-hidden">
        <AnimatedBackdrop
          className="absolute inset-x-0 top-0 h-[36rem] opacity-60 [mask-image:radial-gradient(ellipse_at_68%_42%,black,transparent_66%)] sm:opacity-85"
          intensity={0.9}
        />

        <div className="shell relative pb-16 pt-14 md:pb-24 md:pt-24">
          <div className="max-w-4xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <AvailabilityBadge />
                <span className="eyebrow">{site.disciplines}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 display-xl text-ink">
                I design complex enterprise products that people can{" "}
                <em className="italic text-accent">actually use</em>.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
                Two years simplifying role-based workflows across HRTech, healthcare
                IoT, and retail — turning dense, multi-step systems into interfaces
                people get on the first try.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="#work">View case studies</Button>
                <Button href={site.resume} variant="secondary" download>
                  Download résumé
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320}>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-24 md:grid-cols-4">
              {[
                { value: "500+", label: "Hospital sensors monitored" },
                { value: "76%", label: "Faster issue identification" },
                { value: "3×", label: "Faster retail checkout" },
                { value: "2+ yrs", label: "Designing enterprise products" },
              ].map((stat) => (
                <div key={stat.label} className="bg-bg px-5 py-6">
                  <dt className="font-display text-3xl leading-none text-ink">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-xs leading-relaxed text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Work                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section id="work" className="shell scroll-mt-24 py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Two problems worth solving."
            description="Both projects share the same core challenge: a system with too many roles, too many states, and too little room for error. Here's how I untangled each one."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-10">
          {studies.map((study, i) => (
            <Reveal key={study.meta.slug} delay={i * 100}>
              <ProjectCard study={study.meta} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Process                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-line bg-surface/50 py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="How I work"
              title="Structure before pixels."
              description="Every project follows the same spine. It keeps the work honest and the handoff clean."
            />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-16 md:grid-cols-5">
            {processSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 70} className="bg-bg">
                <div className="h-full px-5 py-6">
                  <span className="font-mono text-[0.65rem] tracking-wider text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-medium text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* About snapshot                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.15fr_1fr] md:gap-16">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="mt-3 display-lg text-ink">
              A designer who likes the messy part.
            </h2>
            <div className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed text-muted">
              <p>
                I came to design through a business degree, not an art school. That
                background is why I start with the problem and the numbers before I
                open Figma — and why I&rsquo;m comfortable in rooms full of
                stakeholders who all want something different.
              </p>
              <p>
                My best work happens on systems nobody wants to touch: HR platforms
                with five user roles, sensor dashboards that need to surface a
                failure in one glance, billing flows that have to survive a queue of
                impatient customers.
              </p>
            </div>
            <div className="mt-7">
              <Button href="/about" variant="ghost">
                More about me →
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="eyebrow">Tools I reach for</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tools.slice(0, 12).map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
                <Tag tone="accent">+ {tools.length - 12} more</Tag>
              </div>

              <div className="mt-8 rule" />

              <p className="eyebrow mt-8">Currently</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Based in {site.location}. Open to UI/UX and product design roles in
                SaaS, HRTech, and enterprise software.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block text-sm text-accent underline-offset-4 hover:underline"
              >
                Get in touch →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Contact CTA                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="shell pb-8 md:pb-16">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-accent-deep px-6 py-14 md:px-14 md:py-20">
            <AnimatedBackdrop
              variant="dark"
              className="absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_80%_15%,black,transparent_70%)]"
              intensity={0.75}
            />

            <div className="relative">
              <p className="eyebrow text-white/60">Next step</p>
              <h2 className="mt-4 max-w-2xl display-lg text-white">
                Have a system that needs untangling?
              </h2>
              <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-white/75">
                I&rsquo;m available for full-time roles and select freelance projects.
                The fastest way to reach me is email.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-accent-strong transition-transform hover:-translate-y-px"
                >
                  {site.email}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Contact page →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
