import { Poppins } from "next/font/google";
import { Reveal } from "@/components/ui/Reveal";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

const palette = [
  { name: "Primary", hex: "#1E89B0", role: "Actions, active states, navigation", ink: "#ffffff" },
  { name: "Background", hex: "#EDF7FA", role: "App background", ink: "#202020" },
  { name: "Text", hex: "#202020", role: "Primary text", ink: "#ffffff" },
  { name: "Normal", hex: "#4EA24C", role: "Sensor within safe range", ink: "#ffffff" },
  { name: "Warning", hex: "#F88D2F", role: "Drifting out of range", ink: "#202020" },
  { name: "Critical", hex: "#E42929", role: "Immediate attention required", ink: "#ffffff" },
];

export function PaletteGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
      {palette.map((colour, i) => (
        <Reveal key={colour.name} delay={i * 60}>
          <div className="glass h-full overflow-hidden rounded-[1.25rem] p-2.5">
            <div
              className="flex h-24 flex-col justify-end rounded-[0.9rem] p-3 md:h-28"
              style={{ backgroundColor: colour.hex, color: colour.ink }}
            >
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] opacity-80">
                {colour.hex}
              </span>
            </div>
            <div className="px-1.5 pb-1 pt-3">
              <p className="text-sm font-semibold text-ink">{colour.name}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                {colour.role}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Type scale                                                          */
/* ------------------------------------------------------------------ */

const typeScale = [
  { label: "Display", spec: "32 / 40 · Bold", text: "Sensor Overview", className: "text-[2rem] leading-[1.25] font-bold tracking-[-0.02em]" },
  { label: "Heading", spec: "24 / 32 · SemiBold", text: "Diagnostics Wing", className: "text-2xl leading-8 font-semibold tracking-[-0.01em]" },
  { label: "Title", spec: "18 / 26 · Medium", text: "Connected Buildings", className: "text-lg leading-[1.45] font-medium" },
  { label: "Body", spec: "14 / 22 · Regular", text: "Monitor and manage your branch devices.", className: "text-sm leading-[1.6] font-normal" },
  { label: "Caption", spec: "12 / 18 · Regular", text: "Last updated 09:00 AM", className: "text-xs leading-[1.5] font-normal" },
];

export function TypeScale() {
  return (
    <Reveal>
      <div
        className="glass rounded-[1.5rem] p-6 md:p-8"
        style={{ fontFamily: poppins.style.fontFamily }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-lg font-semibold text-ink">Poppins</p>
          <p className="text-sm text-muted">
            400 · 500 · 600 · 700 — the single typeface across the product
          </p>
        </div>

        <ul className="mt-6 divide-y divide-line">
          {typeScale.map((row) => (
            <li
              key={row.label}
              className="flex flex-col gap-3 py-5 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <div className="w-40 shrink-0">
                <p className="text-[0.8125rem] font-medium text-ink">
                  {row.label}
                </p>
                <p className="mt-0.5 font-mono text-[0.6875rem] text-muted">
                  {row.spec}
                </p>
              </div>
              <p className={`min-w-0 text-ink ${row.className}`}>{row.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Components — status, buttons, inputs, cards                         */
/* ------------------------------------------------------------------ */

export function ComponentShowcase() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {/* Status indicators */}
      <Reveal>
        <div className="glass h-full rounded-[1.5rem] p-6">
          <p className="eyebrow">Status indicators</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Colour never carries meaning alone — every state is paired with a
            label and a reading.
          </p>
          <div className="mt-5 grid gap-2.5">
            {[
              { label: "Normal", value: "36.3°C", colour: "#4EA24C", tint: "rgba(78,162,76,0.12)" },
              { label: "Warning", value: "82%", colour: "#F88D2F", tint: "rgba(248,141,47,0.14)" },
              { label: "Critical", value: "44°C", colour: "#E42929", tint: "rgba(228,41,41,0.12)" },
            ].map((state) => (
              <div
                key={state.label}
                className="flex items-center justify-between rounded-xl border px-4 py-3"
                style={{
                  borderColor: `${state.colour}55`,
                  backgroundColor: state.tint,
                }}
              >
                <span
                  className="flex items-center gap-2 text-sm font-medium"
                  style={{ color: state.colour }}
                >
                  <span
                    aria-hidden
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: state.colour }}
                  />
                  {state.label}
                </span>
                <span
                  className="text-sm font-semibold tabular-nums"
                  style={{ color: state.colour }}
                >
                  {state.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Buttons */}
      <Reveal delay={80}>
        <div className="glass h-full rounded-[1.5rem] p-6">
          <p className="eyebrow">Buttons</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            One clear primary action per screen, sized for thumbs.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <span className="inline-flex h-12 items-center justify-center rounded-xl bg-[#1E89B0] px-5 text-sm font-medium text-white">
              Login
            </span>
            <span className="inline-flex h-12 items-center justify-center rounded-xl border border-[#1E89B0]/35 bg-transparent px-5 text-sm font-medium text-[#1E89B0] dark:text-[#6cc2e0]">
              View History
            </span>
            <span className="inline-flex h-12 items-center justify-center rounded-xl border border-[#4EA24C]/30 bg-[#4EA24C]/10 px-5 text-sm font-medium text-[#2f7a2d] dark:text-[#8fd98d]">
              Search Sensors
            </span>
          </div>
        </div>
      </Reveal>

      {/* Input fields */}
      <Reveal delay={120}>
        <div className="glass h-full rounded-[1.5rem] p-6">
          <p className="eyebrow">Input fields</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Labelled fields with a clear focus state and generous touch targets.
          </p>
          <div className="mt-5 grid gap-4">
            <div>
              <p className="text-sm font-medium text-ink">Email</p>
              <div className="mt-2 flex h-12 items-center gap-3 rounded-xl border border-line bg-surface/70 px-4 text-sm text-muted">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-4 w-4"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 7 8.5 6 8.5-6" />
                </svg>
                Enter a email
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-ink">Search</p>
              <div className="mt-2 flex h-12 items-center gap-3 rounded-xl border border-line bg-surface/70 px-4 text-sm text-ink">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-4 w-4 text-muted"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4 4" />
                </svg>
                Search by building, location
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Sensor card */}
      <Reveal delay={160}>
        <div className="glass h-full rounded-[1.5rem] p-6">
          <p className="eyebrow">Cards</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Device cards pair the reading with the exact location and the
            last-updated time.
          </p>
          <div className="mt-5 rounded-2xl border border-[#E42929]/35 bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Environment Sensor
                </p>
                <p className="mt-1 text-xs text-muted">
                  Diagnostics Wing — Second Floor — ICU Bay 1
                </p>
              </div>
              <span className="rounded-full border border-[#E42929]/35 bg-[#E42929]/10 px-2.5 py-1 text-[0.6875rem] font-medium text-[#c22424] dark:text-[#ff8a8a]">
                Critical
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-4 font-semibold tabular-nums">
                <span className="text-[#E42929]">44°C</span>
                <span className="text-[#4EA24C]">52 %</span>
              </span>
              <span className="text-xs text-muted">09:00 AM</span>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Spacing & grid                                                      */
/* ------------------------------------------------------------------ */

const spacing = [4, 8, 12, 16, 24, 32];

export function LayoutSystem() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      <Reveal>
        <div className="glass h-full rounded-[1.5rem] p-6">
          <p className="eyebrow">Spacing system</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            A 4-point scale keeps every gap, padding and stack predictable.
          </p>
          <ul className="mt-5 space-y-2.5">
            {spacing.map((value) => (
              <li key={value} className="flex items-center gap-4">
                <span className="w-10 shrink-0 font-mono text-xs text-muted">
                  {value}
                </span>
                <span
                  aria-hidden
                  className="h-2.5 rounded-full bg-accent/70"
                  style={{ width: `${value * 4}px` }}
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="glass h-full rounded-[1.5rem] p-6">
          <p className="eyebrow">Grid</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Four columns at 375 px with 16 px margins — everything aligns to the
            same frame.
          </p>
          <div className="mt-5 rounded-2xl border border-line bg-surface/60 p-4">
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="h-24 rounded-lg border border-dashed border-accent/35 bg-accent/10"
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[0.6875rem] text-muted">
              <span>16 px margin</span>
              <span>4 columns</span>
              <span>16 px gutter</span>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
