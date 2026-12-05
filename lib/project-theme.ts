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

const themes: Record<string, ProjectTheme> = {
  iot: {
    // Sampled from the IoT cover's teal background.
    panel: "#2885a7",
    ink: "#ffffff",
    soft: "rgba(255, 255, 255, 0.85)",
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
    // Sampled from the POS cover's green background.
    panel: "#2c7b59",
    ink: "#ffffff",
    soft: "rgba(255, 255, 255, 0.85)",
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

const comingSoon: ProjectTheme = {
  panel: "#242428",
  ink: "#ffffff",
  soft: "rgba(255, 255, 255, 0.85)",
  detail: null,
  strip: ["Coming soon", "In progress", "Under development", "New case study"],
};

export function getProjectTheme(slug: string): ProjectTheme {
  if (slug.startsWith("coming-soon")) return comingSoon;
  return themes[slug] ?? fallback;
}
