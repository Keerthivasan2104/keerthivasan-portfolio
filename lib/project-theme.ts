export type ProjectTheme = {
  /** Solid panel / hero colour. */
  panel: string;
  /** Primary text on the panel. */
  ink: string;
  /** Secondary text on the panel. */
  soft: string;
  /** Device mockup shown large inside the panel. */
  detail: { src: string; width: number; height: number } | null;
};

const themes: Record<string, ProjectTheme> = {
  iot: {
    panel: "#0c5a55",
    ink: "#f1fffd",
    soft: "rgba(241, 255, 253, 0.68)",
    detail: {
      src: "/work/iot/screens-sensor.jpg",
      width: 926,
      height: 872,
    },
  },
  pos: {
    panel: "#1c6b3f",
    ink: "#f2fff7",
    soft: "rgba(242, 255, 247, 0.7)",
    detail: {
      src: "/work/pos/screens-1.jpg",
      width: 1600,
      height: 821,
    },
  },
};

const fallback: ProjectTheme = {
  panel: "#0b0b0c",
  ink: "#ffffff",
  soft: "rgba(255, 255, 255, 0.66)",
  detail: null,
};

export function getProjectTheme(slug: string): ProjectTheme {
  return themes[slug] ?? fallback;
}
