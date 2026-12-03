import Image from "next/image";
import Link from "next/link";
import { getAllCaseStudies } from "@/lib/content";
import { site, skillGroups, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { AnimatedBackdrop } from "@/components/visual/AnimatedBackdrop";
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

export default function HomePage() {
  const studies = getAllCaseStudies();

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <AnimatedBackdrop
          className="absolute inset-x-0 top-0 h-[44rem] opacity-60 [mask-image:radial-gradient(ellipse_at_72%_38%,black,transparent_66%)] sm:opacity-80"
          intensity={0.9}
        />

        <div className="shell relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-16 pt-10 md:pb-20 md:pt-14">
          <div className="hero-fade" style={{ animationDelay: "60ms" }}>
            <AvailabilityBadge />
          </div>

          <h1 className="hero-name mt-7 display-hero text-ink">
            <span className="block">Keerthivasan</span>
            <span className="mt-2 flex items-center gap-4 md:gap-6">
              <span className="relative block h-[0.72em] w-[1.02em] shrink-0 overflow-hidden rounded-[0.16em] bg-accent-soft ring-1 ring-black/10 dark:ring-white/15">
                <Image
                  src="/portrait.jpg"
                  alt="Portrait of Keerthivasan Annadurai"
                  fill
                  priority
                  sizes="(max-width: 768px) 30vw, 16vw"
                  className="object-cover object-[50%_18%]"
                />
              </span>
              <span>Annadurai</span>
            </span>
          </h1>

          <div
            className="hero-fade mt-10 max-w-2xl"
            style={{ animationDelay: "240ms" }}
          >
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              UI/UX designer with 2+ years of experience in enterprise products —
              designing user-centred systems that simplify complex, role-based
              workflows across healthcare IoT, HRTech, and retail.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.resume} download>
                Download résumé
              </Button>
              <Button href="/work" variant="secondary">
                See all projects
              </Button>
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
            className="hidden shrink-0 border-b border-transparent pb-1 text-sm font-medium text-ink transition-colors hover:border-ink md:inline-block"
          >
            All projects
          </Link>
        </div>

        <div className="shell-wide space-y-4 md:space-y-6">
          {studies.map((study) => (
            <ProjectPanel key={study.meta.slug} study={study.meta} />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="shell py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="display-xl text-ink">
            How I think, build &amp; deliver
          </h2>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
            I work on the products nobody wants to touch — the ones with five user
            roles, a dozen states, and no room for a confusing screen.
          </p>
        </div>

        <div className="mt-12 border-t border-line md:mt-14">
          {aboutRows.map((row) => (
            <Link
              key={row.title}
              href={row.href}
              className="group grid gap-3 border-b border-line py-7 md:grid-cols-[13rem_1fr] md:gap-12 md:py-8"
            >
              <h3 className="text-[0.9375rem] font-semibold tracking-tight text-ink">
                {row.title}
              </h3>
              <div>
                <p className="max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">
                  {row.body}
                </p>
                <span className="mt-3 inline-block text-sm font-medium text-accent underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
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

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:gap-10">
          <h3 className="text-base font-semibold tracking-tight text-ink">
            Tools I use
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            {tools.join(", ")}
          </p>
        </div>
      </section>
    </>
  );
}
