import Image from "next/image";
import Link from "next/link";
import { getAllCaseStudies, type CaseStudyMeta } from "@/lib/content";
import { skillGroups, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { ProjectPanel } from "@/components/work/ProjectPanel";

const aboutRows = [
  {
    title: "What I build",
    body: "End-to-end digital products across web, mobile, and enterprise platforms — from research and user flows through to high-fidelity interfaces and the design systems behind them.",
    href: "/work",
    meta: "See the work",
  },
  {
    title: "Background",
    body: "A business degree first, then two years designing healthcare IoT, HR platforms, and retail systems. I read a product problem as a business problem before I open Figma.",
    href: "/about",
    meta: "More about me",
  },
  {
    title: "How I work",
    body: "Discover, define, design, validate, hand off. The same spine on every project, so decisions stay traceable and developers never have to guess what a state should do.",
    href: "/about",
    meta: "The process",
  },
  {
    title: "Career",
    body: "UI/UX Designer at VVASAI Software Solutions, 2024–2026. Before that, a design internship at Design Monkeys working on consulting and e-commerce products.",
    href: "/about",
    meta: "Experience",
  },
];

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

const comingSoonStudies: CaseStudyMeta[] = [
  {
    title: "New case study 03",
    slug: "coming-soon-03",
    order: 3,
    client: "",
    role: "",
    year: "",
    timeline: "",
    team: "",
    platform: "",
    domain: "Enterprise product",
    cover: "",
    summary: "A new enterprise case study is on the way. Check back soon for the full walkthrough.",
    outcome: "",
    tags: ["UI/UX", "In progress"],
    status: "published",
  },
  {
    title: "New case study 04",
    slug: "coming-soon-04",
    order: 4,
    client: "",
    role: "",
    year: "",
    timeline: "",
    team: "",
    platform: "",
    domain: "Mobile workflow",
    cover: "",
    summary: "Another project write-up is in the works, with the details still being put together.",
    outcome: "",
    tags: ["Product", "In progress"],
    status: "published",
  },
];

export default function HomePage() {
  const studies = getAllCaseStudies();
  const homeStudies = [
    ...studies.map((study) => study.meta),
    ...comingSoonStudies,
  ];
  const realProjectCount = studies.length;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="shell pb-12 pt-6 md:pb-16 md:pt-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-start lg:gap-14">
            <h1 className="hero-name display-hero-split text-ink">
              <span className="flex items-center gap-4 md:gap-6">
                <span>Keerthivasan</span>
                <span className="relative block h-[clamp(2.75rem,7vw,6.25rem)] w-[clamp(2.75rem,7vw,6.25rem)] shrink-0 overflow-hidden rounded-[0.6rem] border-[3px] border-white bg-accent-soft shadow-[0_18px_44px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/15 md:rounded-[0.8rem] dark:border-white/25 dark:ring-white/20">
                  <Image
                    src="/portrait.jpg"
                    alt="Portrait of Keerthivasan Annadurai"
                    fill
                    priority
                    sizes="(max-width: 768px) 12vw, 10vw"
                    className="object-cover object-[50%_18%]"
                  />
                </span>
              </span>
              <span className="mt-1 block">Annadurai</span>
            </h1>

            <div
              className="hero-fade lg:pt-5"
              style={{ animationDelay: "140ms" }}
            >
              <AvailabilityBadge />

              <p className="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-muted md:text-lg">
                UI/UX designer with 2+ years of experience in enterprise
                products — designing user-centred systems that simplify complex,
                role-based workflows across healthcare IoT, HRTech, and retail.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button href="/work" variant="secondary">
                  See all projects
                </Button>
                <ResumeLink />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-28 pb-16 pt-4 md:pb-24">
        <div className="shell mb-8 flex items-end justify-between gap-6 md:mb-10">
          <div>
            <h2 className="display-lg text-ink">Two systems, untangled.</h2>
            <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              Both products had too many roles, too many states, and no room for
              error. Each one ends with a number that changed.
            </p>
          </div>

          <Link
            href="/work"
            className="hover-lift hidden shrink-0 rounded-full bg-surface px-5 py-3 text-sm font-medium text-ink shadow-[0_14px_30px_-20px_rgba(0,0,0,0.35)] hover:text-accent-deep md:inline-flex"
          >
            All projects
          </Link>
        </div>

        <Reveal>
          <div className="project-viewport shell">
            <div className="project-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className={`flex ${copy === 1 ? "project-copy--dup" : ""}`}
                  aria-hidden={copy === 1 ? true : undefined}
                  inert={copy === 1 ? true : undefined}
                >
                  {homeStudies.map((study, i) => (
                    <div
                      key={study.slug}
                      className="project-card-wrap w-[86vw] shrink-0 pr-4 sm:w-[70vw] md:pr-6 lg:w-[44rem]"
                    >
                      <ProjectPanel
                        study={study}
                        index={i}
                        comingSoon={i >= realProjectCount}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* About */}
      <section className="shell py-16 md:py-24">
        <h2 className="display-xl text-ink">
          How I think, build &amp; deliver
        </h2>
        <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
          I work on the products nobody wants to touch — the ones with five user
          roles, a dozen states, and no room for a confusing screen.
        </p>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-surface md:mt-12">
          {aboutRows.map((row, i) => (
            <Link
              key={row.title}
              href={row.href}
              className={`group grid gap-2 px-5 py-6 transition-colors hover:bg-bg md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10 md:px-8 md:py-7 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <h3 className="text-sm font-semibold text-ink md:pt-0.5">
                {row.title}
              </h3>
              <div>
                <p className="max-w-2xl text-sm leading-relaxed text-muted">
                  {row.body}
                </p>
                <span className="mt-2 inline-block text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:decoration-accent-deep">
                  {row.meta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="shell pb-16 md:pb-24">
        <h2 className="display-xl text-ink">Design skills &amp; expertise</h2>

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

        <div className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:items-baseline sm:gap-6">
          <span className="font-semibold text-ink">Tools</span>
          <p className="text-muted">{tools.join(", ")}</p>
        </div>
      </section>
    </>
  );
}
