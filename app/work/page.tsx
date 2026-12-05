import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/content";
import { site } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected UI/UX case studies by Keerthivasan Annadurai — healthcare IoT monitoring and retail point-of-sale billing systems.",
};

export default function WorkPage() {
  const studies = getAllCaseStudies();

  return (
    <>
      <section className="shell pt-8 md:pt-12">
        <AvailabilityBadge />

        <h1 className="mt-6 display-xl text-ink">
          Projects &amp; <br />
          case studies
        </h1>

        <div className="mt-6 grid gap-7 md:grid-cols-[1.25fr_1fr] md:items-end">
          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted">
            Two in-depth case studies from enterprise product work — a real-time
            sensor monitoring app for hospitals, and a mobile billing system
            built for the retail counter. Both started with the same problem: too
            many roles, too many states, too little room for error.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <Button href="/contact">Start a conversation</Button>
            <ResumeLink variant="link" className="px-2" />
          </div>
        </div>
      </section>

      <section className="shell mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-x-6 md:gap-y-12">
        {studies.map((study, i) => (
          <Reveal key={study.meta.slug} delay={i * 80}>
            <ProjectCard study={study.meta} />
          </Reveal>
        ))}
      </section>

      <section className="shell mt-14 md:mt-20">
        <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display-md text-ink">
              HR platforms, e-commerce, and consulting sites.
            </h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              Some projects sit under NDA or live in private Figma files. If you
              want the wider walkthrough — employee management, a fashion
              shopping app, or an IT consulting site — ask and I&rsquo;ll show
              you.
            </p>
          </div>

          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              "Can I see more of your work?",
            )}`}
            className="hover-lift inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-surface px-5 py-3 text-sm font-medium text-ink shadow-[0_14px_30px_-20px_rgba(0,0,0,0.35)] hover:text-accent-deep"
          >
            Ask for more work
          </a>
        </div>
      </section>
    </>
  );
}
