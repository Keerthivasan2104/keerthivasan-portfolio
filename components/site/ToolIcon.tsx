import type { ComponentType, SVGProps } from "react";
import {
  SiClaude,
  SiCss,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
} from "@icons-pack/react-simple-icons";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: string | number;
  title?: string;
};

const brandIcons: Record<string, ComponentType<IconProps>> = {
  Claude: SiClaude,
  CSS: SiCss,
  Figma: SiFigma,
  Framer: SiFramer,
  Gemini: SiGooglegemini,
  Git: SiGit,
  GitHub: SiGithub,
  HTML: SiHtml5,
};

/* Brands without a logo in the icon set fall back to a short monogram. */
const monograms: Record<string, string> = {
  "Adobe XD": "Xd",
  ChatGPT: "GPT",
  FigJam: "FJ",
  "Figma Make": "FM",
  "Google Stitch": "GS",
  Illustrator: "Ai",
  Photoshop: "Ps",
  Uizard: "Uz",
  "VS Code": "VS",
};

export function ToolIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = brandIcons[name];

  if (Icon) {
    return <Icon size={size} aria-hidden="true" />;
  }

  const mark = monograms[name] ?? name.slice(0, 2);

  return (
    <span
      aria-hidden="true"
      className="text-[0.5625rem] font-bold uppercase leading-none tracking-tight"
    >
      {mark}
    </span>
  );
}

export function ToolTile({ name }: { name: string }) {
  return (
    <li className="group flex items-center gap-2.5 rounded-2xl border border-line/70 bg-surface/50 px-3 py-2.5 transition-colors duration-300 hover:border-accent/35">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent-deep group-hover:text-on-accent">
        <ToolIcon name={name} />
      </span>
      <span className="truncate text-xs font-medium text-body">{name}</span>
    </li>
  );
}
