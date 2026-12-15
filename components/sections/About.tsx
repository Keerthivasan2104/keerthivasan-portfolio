import Image from "next/image";
import Link from "next/link";
import { experience, skillGroups, tools } from "@/lib/site";
import { ToolTile } from "@/components/site/ToolIcon";

const skillBlurbs = [
  "Research, requirements, flows and information architecture — the thinking that happens before the pixels.",
  "High-fidelity interfaces, responsive layouts, and the component systems that keep them consistent.",
  "Usability testing, iteration, and developer handoff that survives contact with the build.",
];

const skillIcons = [
  <svg
    key="research"
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    className="h-5 w-5"
  >
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>,
  <svg
    key="ui"
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17" />
    <path d="M8 13h5" />
  </svg>,
  <svg
    key="testing"
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M4.5 12.5 9 17l10.5-10" />
  </svg>,
];

const systemSkills = ["Design Systems", "Reusable Components", "Style Guides"];

const aiTools = [
  "Figma Make",
  "Uizard",
  "Google Stitch",
  "ChatGPT",
  "Claude",
  "Gemini",
];

export function AboutSection() {
  return (
    <section id="about" className="shell py-16 md:py-24">
      <p className="eyebrow">About</p>

      {/* Bio + portrait */}
      <div className="mt-6 grid gap-6 md:mt-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,0.65fr)]">
        <div className="glass flex flex-col rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
          <div className="max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            <p>
              Hi! I&rsquo;m Keerthivasan Annadurai, a UI/UX and Product Designer
              with 3+ years of experience creating intuitive, user-centred
              digital experiences. I combine creativity, design thinking, and
              problem-solving to build meaningful products that balance user
              needs with business goals.
            </p>
            <p>
              I specialize in designing SaaS platforms, IoT monitoring
              applications, healthcare solutions, HR management systems, and
              e-commerce experiences for web and mobile. My focus is on
              simplifying complex workflows, improving usability, and
              transforming business requirements into seamless digital
              experiences.
            </p>
            <p>
              My expertise includes user research, information architecture,
              user flows, wireframing, interactive prototyping, usability
              testing, and high-fidelity UI design. I turn user needs and
              business requirements into clear design solutions that make
              products easier to understand and use.
            </p>
            <p>
              I also focus on responsive design, reusable components, design
              systems, and consistent UI patterns. By collaborating with product
              teams and developers throughout the design process, I aim to
              deliver practical, scalable, and user-friendly digital products.
            </p>
          </div>

          <Link
            href="/resume"
            className="group mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
          >
            Explore my résumé
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        <div className="glass relative min-h-[20rem] overflow-hidden rounded-[2rem] p-2 md:rounded-[2.5rem]">
          <div className="relative h-full min-h-[19rem] overflow-hidden rounded-[1.6rem] bg-accent-soft">
            <Image
              src="/portrait.jpg"
              alt="Keerthivasan Annadurai, UI/UX designer"
              fill
              sizes="(min-width: 1024px) 26rem, 100vw"
              className="object-cover object-[50%_18%]"
            />
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="glass mt-6 rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="eyebrow">Experience</p>
            <h3 className="mt-2 display-md text-ink">Where I&rsquo;ve worked.</h3>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            3+ years · Enterprise products
          </p>
        </div>

        <ol className="mt-8 border-l border-line/70 pl-6 md:pl-8">
          {experience.map((job) => (
            <li key={job.company} className="relative pb-9 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-6 top-[0.4rem] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-deep ring-4 ring-bg md:-left-8"
              />

              <div className="grid gap-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
                <div>
                  <p className="whitespace-nowrap text-xs font-semibold text-muted">
                    {job.period}
                  </p>
                  <p className="mt-1 text-sm text-muted/80">{job.location}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-ink">{job.role}</h4>
                  <p className="text-sm font-medium text-accent">{job.company}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {job.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {job.highlights.map((item) => (
                      <li
                        key={item}
                        className="glass-pill rounded-full px-3 py-1.5 text-xs text-body"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Design skills + tools */}
      <div className="glass mt-6 rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
        <p className="eyebrow">Design</p>
        <h3 className="mt-2 display-md text-ink">What I bring to a team.</h3>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {skillGroups.slice(0, 3).map((group, i) => (
            <div
              key={group.title}
              className="flex flex-col rounded-3xl border border-line/70 bg-surface/45 p-5 transition-colors duration-300 hover:border-accent/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                {skillIcons[i]}
              </span>
              <h4 className="mt-4 text-base font-semibold text-ink">
                {group.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {skillBlurbs[i]}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line/60 px-2.5 py-1 text-[0.6875rem] leading-none text-body/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-9 border-t border-line/70 pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <p className="eyebrow">Tools</p>
            <p className="text-xs text-muted">Daily drivers, not a checklist.</p>
          </div>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {tools.map((tool) => (
              <ToolTile key={tool} name={tool} />
            ))}
          </ul>
        </div>
      </div>

      {/* Systems + AI */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
          <p className="eyebrow">Design systems</p>
          <h3 className="mt-2 display-md text-ink">
            Built to stay consistent.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The structure behind the screens: reusable components, shared
            styles, and style guides that keep responsive web and mobile
            products coherent as they grow.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            In Figma, I build the component library once and reuse it across
            flows, so new screens inherit the same spacing, states, and
            interaction patterns instead of reinventing them.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {systemSkills.map((skill) => (
              <span
                key={skill}
                className="glass-pill rounded-full px-3 py-1.5 text-xs font-medium text-body"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="glass rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
          <p className="eyebrow">AI</p>
          <h3 className="mt-2 display-md text-ink">AI in the workflow.</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            AI tools sit alongside the design process, not in place of it. I use
            them to explore directions faster and pressure-test flows, copy, and
            edge cases before the work goes into Figma.
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {aiTools.map((tool) => (
              <ToolTile key={tool} name={tool} />
            ))}
          </ul>

          <p className="mt-6 border-t border-line/70 pt-5 text-sm leading-relaxed text-muted">
            The tools speed up the work. The product thinking stays mine.
          </p>
        </div>
      </div>
    </section>
  );
}
