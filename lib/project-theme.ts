export type ProjectTheme = {
  /** Solid panel / hero colour. */
  panel: string;
  /** Primary text on the panel. */
  ink: string;
  /** Secondary text on the panel. */
  soft: string;
  /** Device mockup shown large inside the panel. */
  detail: { src: string; width: number; height: number } | null;
  /** Capability words that scroll across the bottom of the panel. */
  strip: string[];
};

/** One hard green for every project surface, instead of per-project panel colours. */
const PANEL = "#1c6b3f";

const themes: Record<string, ProjectTheme> = {
  iot: {
    panel: PANEL,
    ink: "#f2fff7",
    soft: "rgba(242, 255, 247, 0.7)",
    detail: {
      src: "/work/iot/screens-sensor.jpg",
      width: 926,
      height: 872,
    },
    strip: [
      "Real-time monitoring",
      "500+ sensors",
      "Alert triage",
      "Role-based access",
      "Design system",
      "Mobile app",
    ],
  },
  pos: {
    panel: PANEL,
    ink: "#f2fff7",
    soft: "rgba(242, 255, 247, 0.7)",
    detail: {
      src: "/work/pos/screens-1.jpg",
      width: 1600,
      height: 821,
    },
    strip: [
      "Mobile billing",
      "Split payments",
      "Faster checkout",
      "Inventory",
      "Design system",
      "Retail",
    ],
  },
};

const fallback: ProjectTheme = {
  panel: "#0b0b0c",
  ink: "#ffffff",
  soft: "rgba(255, 255, 255, 0.66)",
  detail: null,
  strip: ["Case study", "UX", "UI", "Design system"],
};

export function getProjectTheme(slug: string): ProjectTheme {
  return themes[slug] ?? fallback;
}
