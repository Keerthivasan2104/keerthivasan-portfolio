"use client";

import { useEffect, useRef } from "react";

type Variant = "light" | "dark";

type AnimatedBackdropProps = {
  variant?: Variant;
  className?: string;
  /** Number of lattice nodes. Higher is denser and more expensive. */
  nodes?: number;
  /** Multiplies the opacity of the whole scene, 0–1. */
  intensity?: number;
};

const COLORS: Record<Variant, string> = {
  light: "11, 79, 108",
  dark: "255, 255, 255",
};

/** The light scene follows the theme accent so it stays visible on dark. */
function readAccentColor(fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-rgb")
    .trim();

  return value || fallback;
}

/** Evenly distributed points on a unit sphere. */
function fibonacciSphere(count: number): Array<[number, number, number]> {
  const points: Array<[number, number, number]> = [];
  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * increment;
    points.push([Math.cos(phi) * radius, y, Math.sin(phi) * radius]);
  }

  return points;
}

/** Connect neighbouring points so the sphere reads as a lattice. */
function buildEdges(
  points: Array<[number, number, number]>,
  threshold: number,
): Array<[number, number]> {
  const edges: Array<[number, number]> = [];
  const limit = threshold * threshold;

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i];
      const b = points[j];
      const dx = a[0] - b[0];
      const dy = a[1] - b[1];
      const dz = a[2] - b[2];

      if (dx * dx + dy * dy + dz * dz <= limit) edges.push([i, j]);
    }
  }

  return edges;
}

/** A circle tilted out of the equatorial plane. */
function buildRing(
  radius: number,
  tiltX: number,
  segments = 96,
): Array<[number, number, number]> {
  const points: Array<[number, number, number]> = [];
  const cos = Math.cos(tiltX);
  const sin = Math.sin(tiltX);

  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    points.push([x, -z * sin, z * cos]);
  }

  return points;
}

export function AnimatedBackdrop({
  variant = "light",
  className = "",
  nodes = 190,
  intensity = 1,
}: AnimatedBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let color =
      variant === "dark" ? COLORS.dark : readAccentColor(COLORS.light);
    const points = fibonacciSphere(nodes);
    const edges = buildEdges(points, 0.36);
    const rings = [buildRing(1.45, 0.62), buildRing(1.68, -0.4)];

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let clock = 0;
    let last = 0;
    let inView = true;
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const draw = (time: number) => {
      if (!width || !height) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      const t = time * 0.00018;
      const angleY = t * 1.1 + pointerX * 0.34;
      const angleX = -0.32 + Math.sin(t * 0.9) * 0.12 + pointerY * 0.18;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const compact = width < 720;
      const radius =
        Math.min(width, height) *
        (compact ? 0.34 : 0.39) *
        (1 + Math.sin(t * 0.7) * 0.018);
      const cx = width * (compact ? 0.5 : 0.72);
      const cy = height * (compact ? 0.42 : 0.46);
      const fov = 3.1;

      const project = (point: [number, number, number]) => {
        const x1 = point[0] * cosY - point[2] * sinY;
        const z1 = point[0] * sinY + point[2] * cosY;
        const y1 = point[1] * cosX - z1 * sinX;
        const z2 = point[1] * sinX + z1 * cosX;
        const scale = fov / (fov + z2);

        return {
          x: cx + x1 * radius * scale,
          y: cy + y1 * radius * scale,
          z: z2,
          scale,
        };
      };

      // Soft halo behind the lattice.
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.55);
      glow.addColorStop(0, `rgba(${color}, ${0.06 * intensity})`);
      glow.addColorStop(0.55, `rgba(${color}, ${0.022 * intensity})`);
      glow.addColorStop(1, `rgba(${color}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const projected = points.map(project);

      // Orbit rings.
      ctx.lineWidth = 0.7;
      for (const ring of rings) {
        const ringPoints = ring.map(project);
        ctx.beginPath();
        ringPoints.forEach((point, index) => {
          if (index === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.closePath();
        ctx.strokeStyle = `rgba(${color}, ${0.1 * intensity})`;
        ctx.stroke();
      }

      // Lattice edges, brighter as they come toward the viewer.
      ctx.lineWidth = 0.65;
      for (const [a, b] of edges) {
        const start = projected[a];
        const end = projected[b];
        const depth = (start.z + end.z) / 2;
        const alpha = (0.05 + 0.17 * ((depth + 1) / 2)) * intensity;

        ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
      }

      // Nodes.
      for (const point of projected) {
        const alpha = (0.16 + 0.52 * ((point.z + 1) / 2)) * intensity;
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 0.9 * point.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!last) last = now;
      clock += Math.min(now - last, 64);
      last = now;
      draw(clock);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || reduceMotion) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      if (reduceMotion) draw(0);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !document.hidden) start();
        else stop();
      },
      { rootMargin: "160px" },
    );
    intersectionObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      if (variant === "dark") return;
      color = readAccentColor(COLORS.light);
      if (reduceMotion) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [variant, nodes, intensity]);

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
