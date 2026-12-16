import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { Screen } from "./screens";

/* ------------------------------------------------------------------ */
/* CaseSection — numbered editorial section wrapper                    */
/* ------------------------------------------------------------------ */

export function CaseSection({
  index,
  label,
  title,
  lead,
  children,
  className = "",
}: {
  index: string;
  label: string;
  title?: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`shell py-14 md:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.6875rem] font-medium tracking-[0.18em] text-accent">
              {index}
            </span>
            <span className="eyebrow">{label}</span>
            <span aria-hidden className="ml-2 h-px flex-1 bg-line" />
          </div>

          {title ? (
            <h2 className="display-lg mt-6 max-w-3xl text-ink">{title}</h2>
          ) : null}

          {lead ? (
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              {lead}
            </p>
          ) : null}
        </Reveal>

        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PhoneScreen — a real product screenshot, rendered at full quality   */
/* ------------------------------------------------------------------ */

export function PhoneScreen({
  screen,
  priority = false,
  sizes = "(max-width: 640px) 72vw, (max-width: 1024px) 34vw, 300px",
  className = "",
  maxWidth = "max-w-[18rem]",
}: {
  screen: Screen;
  priority?: boolean;
  sizes?: string;
  className?: string;
  maxWidth?: string;
}) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <div className={`group relative mx-auto w-full ${maxWidth}`}>
        <Image
          src={screen.src}
          alt={screen.alt}
          width={900}
          height={1842}
          priority={priority}
          sizes={sizes}
          className="h-auto w-full drop-shadow-[0_26px_44px_rgba(15,23,42,0.18)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 dark:drop-shadow-[0_26px_44px_rgba(0,0,0,0.65)]"
        />
      </div>
      {screen.caption ? (
        <figcaption className="mx-auto mt-4 max-w-[17rem] text-center text-[0.8125rem] leading-relaxed text-muted">
          {screen.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* ScreenRow — 1 large, 2 side-by-side, or 3 in sequence               */
/* ------------------------------------------------------------------ */

export function ScreenRow({
  screens,
  columns = 2,
  delayStep = 90,
  maxWidth = "max-w-[18rem]",
}: {
  screens: Screen[];
  columns?: 1 | 2 | 3;
  delayStep?: number;
  maxWidth?: string;
}) {
  const widths = {
    1: "max-w-[20rem] grid-cols-1",
    2: "max-w-3xl grid-cols-1 sm:grid-cols-2",
    3: "max-w-5xl grid-cols-1 sm:grid-cols-3",
  }[columns];

  return (
    <div className={`mx-auto grid items-start gap-8 md:gap-10 ${widths}`}>
      {screens.map((screen, i) => (
        <Reveal key={screen.src} delay={i * delayStep}>
          <PhoneScreen screen={screen} maxWidth={maxWidth} />
        </Reveal>
      ))}
    </div>
  );
}
