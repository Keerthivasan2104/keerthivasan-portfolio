import { getAllCaseStudies } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectPanel } from "@/components/work/ProjectPanel";

export function WorkSection() {
  const studies = getAllCaseStudies().map((study) => study.meta);

  return (
    <section id="work" className="shell py-16 md:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="mt-3 display-xl text-ink">
            Two systems, untangled.
          </h2>
        </div>

        <p className="max-w-md text-[0.9375rem] leading-relaxed text-muted md:text-right">
          Both products had too many roles, too many states, and no room for
          error. Each one ends with a number that changed.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
        {studies.map((study, i) => (
          <Reveal
            key={study.slug}
            delay={i * 100}
            className="h-full"
          >
            <ProjectPanel study={study} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
