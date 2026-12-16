import Image from "next/image";
import type { CaseStudy, CaseStudyMeta } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLink } from "@/components/site/SectionLink";
import { NextProject } from "@/components/case-study/NextProject";
import { screens } from "./screens";
import { CaseSection, PhoneScreen, ScreenRow } from "./ui";
import { ApproachCards, HierarchyFlow, InsightCards, OutcomeList } from "./visuals";
import {
  ComponentShowcase,
  LayoutSystem,
  PaletteGrid,
  TypeScale,
} from "./design-system";

const details = [
  { label: "Company", value: "VVASAI Software Solutions" },
  { label: "Role", value: "UI/UX Designer — End-to-end UX/UI" },
  { label: "Domain", value: "Healthcare / IoT" },
  { label: "Platform", value: "Mobile application — iOS & Android" },
  { label: "Duration", value: "3 months" },
  { label: "Tools", value: "Figma, FigJam" },
];

function ExperienceGroup({
  letter,
  title,
  description,
  note,
  children,
}: {
  letter: string;
  title: string;
  description: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="glass rounded-[1.75rem] p-5 sm:p-6 md:rounded-[2rem] md:p-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface/70 font-mono text-xs font-medium text-accent">
            {letter}
          </span>
          <h3 className="display-md text-ink">{title}</h3>
        </div>

        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted md:text-base">
          {description}
        </p>

        <div className="mt-8 md:mt-10">{children}</div>

        {note ? (
          <p className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            {note}
          </p>
        ) : null}
      </section>
    </Reveal>
  );
}

export function IotCaseStudy({
  study,
  next,
}: {
  study: CaseStudyMeta;
  next?: CaseStudy;
}) {
  return (
    <article>
      {/* 01 — Project Overview */}
      <header className="shell pt-8 md:pt-12">
        <SectionLink
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>←</span> All projects
        </SectionLink>

        <div className="mx-auto mt-8 max-w-6xl md:mt-10">
          <Reveal>
            <div className="overflow-hidden rounded-[1.5rem] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.55)] md:rounded-[2rem]">
              <Image
                src="/covers/iot-cover.jpg"
                alt="Banner for the IoT Sensor Monitor Application showing the dashboard, branch list and sensor detail screens"
                width={1600}
                height={889}
                priority
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="h-auto w-full"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid items-center gap-10 md:mt-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.6875rem] font-medium tracking-[0.18em] text-accent">
                  01
                </span>
                <span className="eyebrow">Project overview</span>
              </div>

              <h1 className="display-xl mt-5 text-ink">{study.title}</h1>

              <p className="mt-5 max-w-xl text-xl leading-snug font-medium tracking-tight text-ink md:text-2xl">
                Making hospital sensor monitoring simpler and more accessible.
              </p>

              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
                The application is a mobile application designed to help
                hospital teams monitor connected IoT sensors across multiple
                branches, buildings, floors, and rooms. It provides real-time
                sensor status, detailed device information, historical
                readings, and alerts to help users identify abnormal conditions
                and respond efficiently.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[0.75rem] font-medium text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120} className="flex justify-center lg:justify-end">
              <PhoneScreen
                screen={{ ...screens.dashboard, caption: "" }}
                priority
                maxWidth="max-w-[19rem]"
                sizes="(max-width: 1024px) 62vw, 304px"
              />
            </Reveal>
          </div>

          <Reveal delay={160}>
            <dl className="glass mt-12 grid grid-cols-2 gap-x-6 gap-y-5 rounded-[1.5rem] p-6 sm:grid-cols-3 md:mt-16 md:p-8 lg:grid-cols-6">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-muted">{item.label}</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      {/* 02 — Problem & Research */}
      <CaseSection
        index="02"
        label="Problem & Research"
        title="Understanding the monitoring challenges"
      >
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            <p>
              Hospitals rely on connected sensors to monitor environmental
              conditions across different areas. As the number of devices
              increases, staff need a clear way to identify abnormal readings,
              locate affected sensors, and review device information.
            </p>
            <p>
              Without a structured monitoring experience, finding the right
              device and understanding its current condition can become
              time-consuming.
            </p>
          </div>

          <Reveal delay={100}>
            <aside className="glass h-full rounded-[1.5rem] p-6 md:p-7">
              <p className="eyebrow">Research approach</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                I personally contributed to the research and UX design process.
                I explored user needs and monitoring challenges to understand
                what information hospital staff needed and how they navigated
                between devices.
              </p>
            </aside>
          </Reveal>
        </div>

        <p className="eyebrow mt-10 mb-4 md:mt-12">Research themes</p>
        <InsightCards />
      </CaseSection>

      {/* 03 — UX Strategy & Information Architecture */}
      <CaseSection
        index="03"
        label="UX Strategy & Information Architecture"
        title="Structuring the monitoring experience"
        lead="I organized the application around the physical structure of a hospital. This helps users move from a broader location to an individual sensor without getting lost."
      >
        <HierarchyFlow />

        <div className="mt-6 md:mt-8">
          <ApproachCards />
        </div>

        <div className="mt-10 md:mt-14">
          <p className="eyebrow mb-6 text-center">The same dashboard, two lenses</p>
          <ScreenRow
            screens={[screens.dashboardStatus, screens.dashboard]}
            columns={2}
            maxWidth="max-w-[16.5rem]"
          />
        </div>
      </CaseSection>

      {/* 04 — Product Experience */}
      <CaseSection
        index="04"
        label="Product experience"
        title="Designed around the task at hand"
        lead="Every screen is grouped by the job it supports — from choosing a branch to reading a single sensor's history."
      >
        <div className="space-y-6 md:space-y-8">
          <ExperienceGroup
            letter="A"
            title="Branch selection & dashboard"
            description="The dashboard provides a centralized overview of connected sensors and their current conditions. I designed the status indicators and summary cards to help users quickly identify critical and warning devices."
            note="Dashboard figures shown are one selected branch example — 100 devices: 40 critical, 25 warning, 35 normal — not the total across the system."
          >
            <ScreenRow
              screens={[screens.branchSelect, screens.dashboard]}
              columns={2}
            />
          </ExperienceGroup>

          <ExperienceGroup
            letter="B"
            title="Location navigation"
            description="To make sensor discovery easier, I structured device navigation around the hospital's physical layout. Users can move from a selected branch to a building, floor, and room before accessing the required sensor."
          >
            <ScreenRow
              screens={[screens.floors, screens.roomSensors]}
              columns={2}
            />
          </ExperienceGroup>

          <ExperienceGroup
            letter="C"
            title="Sensor details & history"
            description="The sensor detail screen brings important device information together in one place. Users can review current readings, operating ranges, device status, and historical data to better understand changes in sensor conditions."
          >
            <ScreenRow
              screens={[screens.sensorTemperature, screens.sensorHumidity]}
              columns={2}
            />
            <div className="mt-8 md:mt-10">
              <ScreenRow screens={[screens.historyStatistics]} columns={1} />
            </div>
          </ExperienceGroup>

          <ExperienceGroup
            letter="D"
            title="Alerts & notifications"
            description="I designed the alert experience to make abnormal sensor conditions easier to recognize. Clear status labels and device information help users understand which sensor needs attention and where it is located."
          >
            <ScreenRow
              screens={[screens.historyAlerts, screens.notifications]}
              columns={2}
            />
          </ExperienceGroup>

          <ExperienceGroup
            letter="E"
            title="Authentication & supporting screens"
            description="I also designed the supporting authentication and navigation screens to provide a consistent experience across the application."
          >
            <ScreenRow
              screens={[screens.login]}
              columns={1}
              maxWidth="max-w-[14rem]"
            />
          </ExperienceGroup>
        </div>
      </CaseSection>

      {/* 05 — Visual Design System */}
      <CaseSection
        index="05"
        label="Visual design system"
        title="Building a consistent interface"
        lead="I created a visual design system to maintain consistency across the application, including typography, colour, spacing, and reusable interface components."
      >
        <div className="space-y-6 md:space-y-8">
          <div>
            <p className="eyebrow mb-4">Colour palette</p>
            <PaletteGrid />
          </div>

          <TypeScale />
          <ComponentShowcase />
          <LayoutSystem />
        </div>
      </CaseSection>

      {/* 06 — Outcomes & Project Impact */}
      <CaseSection
        index="06"
        label="Outcomes & Project impact"
        title="Improving the monitoring experience"
        lead="The final design brought sensor monitoring, location-based navigation, device details, and alerts into one mobile experience."
      >
        <OutcomeList />
      </CaseSection>

      {/* 07 — Reflection */}
      <CaseSection index="07" label="Reflection" title="What I learned">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            <p>
              Designing this application helped me understand how to simplify
              complex IoT information into a mobile experience that users can
              navigate and understand.
            </p>
            <p>
              One of the key challenges was organizing a large number of
              sensors across multiple hospital locations while making critical
              conditions easy to identify.
            </p>
            <p>
              This project strengthened my experience in research, information
              architecture, user flows, interaction design, visual design,
              prototyping, and developer handoff.
            </p>
          </div>

          <Reveal delay={100}>
            <blockquote className="glass mt-8 rounded-[1.5rem] border-l-2 border-accent px-6 py-6 md:px-8 md:py-7">
              <p className="text-lg leading-relaxed font-medium tracking-tight text-ink md:text-xl">
                My goal was to make complex hospital sensor monitoring easier
                to understand, navigate, and act on.
              </p>
            </blockquote>
          </Reveal>
        </div>
      </CaseSection>

      <div className="shell pb-16 md:pb-24">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-sm leading-relaxed text-muted">
            Want the full walkthrough? I&rsquo;m happy to talk through the
            decisions behind this project.
          </p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              `Question about ${study.title}`,
            )}`}
            className="shrink-0 text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Ask me about it
          </a>
        </div>
      </div>

      {next ? (
        <div className="pb-16 md:pb-24">
          <NextProject study={next} />
        </div>
      ) : null}
    </article>
  );
}
