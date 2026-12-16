import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ */
/* InsightCards — the three research themes                            */
/* ------------------------------------------------------------------ */

const insights = [
  {
    title: "Real-time visibility",
    body: "Users need to understand the current condition of connected sensors.",
    icon: (
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    ),
  },
  {
    title: "Easy device navigation",
    body: "Users need to locate sensors through the hospital’s physical structure.",
    icon: (
      <path d="M12 21s6.5-5.4 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    ),
  },
  {
    title: "Accessible device information",
    body: "Users need to review sensor readings, status, and history.",
    icon: (
      <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18V6A1.5 1.5 0 0 1 5 4.5Z M7.5 9.5h9 M7.5 13h9 M7.5 16h5" />
    ),
  },
];

export function InsightCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-5">
      {insights.map((item, i) => (
        <Reveal key={item.title} delay={i * 90}>
          <article className="glass hover-lift flex h-full flex-col rounded-[1.5rem] p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent-strong">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                {item.icon}
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              {item.body}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* HierarchyFlow — Branch → Building → Floor → Room → Sensor           */
/* ------------------------------------------------------------------ */

const hierarchy = ["Branch", "Building", "Floor", "Room", "Sensor"];

export function HierarchyFlow() {
  return (
    <Reveal>
      <div className="glass overflow-hidden rounded-[1.75rem] p-6 md:p-9">
        <p className="eyebrow">Navigation hierarchy</p>

        <ol className="mt-6 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-1.5">
          {hierarchy.map((step, i) => (
            <li
              key={step}
              className="flex flex-col items-center gap-2 sm:flex-1 sm:flex-row sm:gap-1.5"
            >
              <span
                className={`flex w-full items-center justify-center rounded-xl border px-3 py-3 text-sm font-medium sm:flex-1 ${
                  i === hierarchy.length - 1
                    ? "border-accent/40 bg-accent-soft text-accent-strong"
                    : "border-line bg-surface/70 text-ink"
                }`}
              >
                {step}
              </span>
              {i < hierarchy.length - 1 ? (
                <span aria-hidden className="text-muted">
                  <span className="sm:hidden">↓</span>
                  <span className="hidden sm:inline">→</span>
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-start gap-3 border-t border-line pt-5">
          <span
            aria-hidden
            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-[0.6875rem] text-accent"
          >
            ⇄
          </span>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            A parallel <strong className="font-semibold text-ink">status view</strong>{" "}
            sits on top of the hierarchy: it jumps straight to every critical or
            warning sensor, regardless of where it sits in the building.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* ApproachCards — the two ways into the monitoring experience         */
/* ------------------------------------------------------------------ */

const approaches = [
  {
    label: "Approach 01",
    title: "Status-based monitoring",
    body: "Users can identify normal, warning, and critical sensors from the monitoring dashboard.",
    chips: [
      { text: "Critical", tone: "critical" },
      { text: "Warning", tone: "warning" },
      { text: "Normal", tone: "normal" },
    ],
  },
  {
    label: "Approach 02",
    title: "Location-based navigation",
    body: "Users can browse through branches, buildings, floors, and rooms to find a specific sensor.",
    chips: [
      { text: "Branch", tone: "neutral" },
      { text: "Building", tone: "neutral" },
      { text: "Floor", tone: "neutral" },
      { text: "Room", tone: "neutral" },
    ],
  },
];

const chipTone: Record<string, string> = {
  critical: "border-[#E42929]/30 bg-[#E42929]/10 text-[#c22424] dark:text-[#ff8a8a]",
  warning: "border-[#F88D2F]/35 bg-[#F88D2F]/12 text-[#b4610d] dark:text-[#ffb877]",
  normal: "border-[#4EA24C]/35 bg-[#4EA24C]/12 text-[#2f7a2d] dark:text-[#8fd98d]",
  neutral: "border-line bg-surface/70 text-ink",
};

export function ApproachCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {approaches.map((item, i) => (
        <Reveal key={item.title} delay={i * 90}>
          <article className="glass hover-lift flex h-full flex-col rounded-[1.5rem] p-6 md:p-7">
            <p className="eyebrow">{item.label}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              {item.body}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.chips.map((chip) => (
                <li
                  key={chip.text}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${chipTone[chip.tone]}`}
                >
                  {chip.text}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* OutcomeList — qualitative outcomes, no invented metrics             */
/* ------------------------------------------------------------------ */

const outcomes = [
  "Created a centralized mobile monitoring experience for connected hospital sensors.",
  "Structured navigation from branch to individual sensor.",
  "Made normal, warning, and critical conditions easier to distinguish.",
  "Brought current readings, sensor history, and alerts into a connected workflow.",
];

export function OutcomeList() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 md:gap-5">
      {outcomes.map((item, i) => (
        <Reveal key={item} as="li" delay={i * 80}>
          <div className="glass hover-lift flex h-full items-start gap-4 rounded-[1.5rem] p-5 md:p-6">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent-strong">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-[0.9375rem] leading-relaxed text-ink md:text-base">
              {item}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
