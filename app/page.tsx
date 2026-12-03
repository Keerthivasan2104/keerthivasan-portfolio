import Image from "next/image";
import Link from "next/link";
import { getAllCaseStudies } from "@/lib/content";
import { site, skillGroups, tools } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { AnimatedBackdrop } from "@/components/visual/AnimatedBackdrop";
import { ProjectPanel } from "@/components/work/ProjectPanel";

/* ------------------------------------------------------------------ */
/* Small line icons for the "how I work" cards                         */
/* ------------------------------------------------------------------ */

function GridIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="h-5 w-5">
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-5 w-5">
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8.5 18h4a3 3 0 0 0 3-3V9.5" />
      <path d="m12.5 12 3-2.5 3 2.5" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="h-5 w-5">
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <path d="M3 12h18" />
    </svg>
  );
}

const aboutCards = [
  {
    title: "What I build",
    body: "End-to-end digital products across web, mobile, and enterprise platforms — from research and user flows through to high-fidelity interfaces and the design systems behind them.",
    icon: GridIcon,
    href: "/work",
    meta: "See the work",
  },
  {
    title: "Background",
    body: "A business degree first, then two years designing healthcare IoT, HR platforms, and retail systems. I read a product problem as a business problem before I open Figma.",
    icon: LayersIcon,
    href: "/about",
    meta: "More about me",
  },
  {
    title: "How I work",
    body: "Discover, define, design, validate, hand off. The same spine on every project, so decisions stay traceable and developers never have to guess what a state should do.",
    icon: RouteIcon,
    href: "/about",
    meta: "The process",
  },
  {
    title: "Career",
    body: "UI/UX Designer at VVASAI Software Solutions, 2024–2026. Before that, a design internship at Design Monkeys working on consulting and e-commerce products.",
    icon: BriefcaseIcon,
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
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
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
            className="hero-fade mt-10 grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-end"
            style={{ animationDelay: "240ms" }}
          >
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              UI/UX designer with 2+ years of experience in enterprise products —
              designing user-centred systems that simplify complex, role-based
              workflows across healthcare IoT, HRTech, and retail.
            </p>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button href={site.resume} download>
                Download résumé
                <span aria-hidden>↓</span>
              </Button>
              <Button href="/work" variant="secondary">
                See all projects
                <span aria-hidden>↗</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Work                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section id="work" className="scroll-mt-28 pb-16 pt-4 md:pb-24">
        <div className="shell mb-8 flex items-end justify-between gap-4 md:mb-10">
          <Reveal>
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-3 display-lg text-ink">
              Two systems, untangled.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <Link
              href="/work"
              className="hidden items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent md:inline-flex"
            >
              All projects
              <span aria-hidden>↗</span>
            </Link>
          </Reveal>
        </div>

        <div className="shell-wide space-y-4 md:space-y-6">
          {studies.map((study, i) => (
            <Reveal key={study.meta.slug} delay={i * 90}>
              <ProjectPanel study={study.meta} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* About                                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="shell py-16 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">About me</p>
          <h2 className="mt-4 display-xl text-ink">
            How I think, build &amp; deliver
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted">
            I work on the products nobody wants to touch — the ones with five user
            roles, a dozen states, and no room for a confusing screen.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2">
          {aboutCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={i * 70} className="h-full">
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-32px_rgba(0,0,0,0.35)] md:p-8"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <Icon />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {card.body}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    {card.meta}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Skills                                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="shell pb-16 md:pb-24">
        <Reveal>
          <p className="eyebrow">Capabilities</p>
          <h2 className="mt-3 display-xl text-ink">Design skills &amp; expertise</h2>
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
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {skillBlurbs[i]}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-2">Tools</span>
          {tools.map((tool) => (
            <Tag key={tool}>{tool}</Tag>
          ))}
        </Reveal>
      </section>
    </>
  );
}
