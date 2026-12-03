import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/content";
import { site } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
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
      <section className="shell pt-12 md:pt-20">
        <AvailabilityBadge />
        <h1 className="mt-7 display-hero text-ink">
          Projects &amp; <br />
          case studies
        </h1>

        <div className="mt-9 grid gap-7 md:grid-cols-[1.25fr_1fr] md:items-end">
          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted">
            Two in-depth case studies from enterprise product work — a real-time
            sensor monitoring app for hospitals, and a mobile billing system built
            for the retail counter. Both started with the same problem: too many
            roles, too many states, too little room for error.
          </p>

          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button href="/contact">Start a conversation</Button>
            <Button href={site.resume} variant="secondary" download>
              Download résumé
            </Button>
          </div>
        </div>
      </section>

      <section className="shell mt-12 md:mt-16">
        <div className="border-b border-line">
          {studies.map((study) => (
            <ProjectCard key={study.meta.slug} study={study.meta} />
          ))}
        </div>
      </section>

      <section className="shell mt-14 md:mt-20">
        <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display-md text-ink">
              HR platforms, e-commerce, and consulting sites.
            </h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              Some projects sit under NDA or live in private Figma files. If you
              want the wider walkthrough — employee management, a fashion shopping
              app, or an IT consulting site — ask and I&rsquo;ll show you.
            </p>
          </div>

          <Button
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              "Can I see more of your work?",
            )}`}
            variant="secondary"
            className="shrink-0"
          >
            Ask for more work
          </Button>
        </div>
      </section>
    </>
  );
}
