export type ProjectTheme = {
  /** Solid panel / hero colour. */
  panel: string;
  /** Deeper shade of the panel colour, used for the card frame. */
  frame: string;
  /** Primary text on the panel. */
  ink: string;
  /** Secondary text on the panel. */
  soft: string;
  /** Device mockup shown large inside the panel. */
  detail: { src: string; width: number; height: number } | null;
};

const themes: Record<string, ProjectTheme> = {
  iot: {
    // Sampled from the IoT cover's teal background.
    panel: "#2885a7",
    frame: "#1c5a72",
    ink: "#ffffff",
    soft: "rgba(255, 255, 255, 0.85)",
    detail: {
      src: "/work/iot/screens-sensor.jpg",
      width: 926,
      height: 872,
    },
  },
  pos: {
    // Sampled from the POS cover's green background.
    panel: "#2c7b59",
    frame: "#1f533d",
    ink: "#ffffff",
    soft: "rgba(255, 255, 255, 0.85)",
    detail: {
      src: "/work/pos/screens-1.jpg",
      width: 1600,
      height: 821,
    },
  },
};

const fallback: ProjectTheme = {
  panel: "#0b0b0c",
  frame: "#000000",
  ink: "#ffffff",
  soft: "rgba(255, 255, 255, 0.66)",
  detail: null,
};

export function getProjectTheme(slug: string): ProjectTheme {
  return themes[slug] ?? fallback;
}
