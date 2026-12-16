import { getAllCaseStudies } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectPanel } from "@/components/work/ProjectPanel";

export function WorkSection() {
  const studies = getAllCaseStudies().map((study) => study.meta);

  return (
    <section id="work" className="shell py-16 md:py-24">
      <p className="eyebrow">Work</p>

      <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-8 lg:gap-10">
        {studies.map((study, i) => (
          <Reveal key={study.slug} delay={i * 100} className="h-full">
            <ProjectPanel study={study} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
