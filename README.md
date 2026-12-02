# Keerthivasan — Portfolio

A two-case-study portfolio for a UI/UX designer working on enterprise products.
Next.js 15 (App Router) · Tailwind CSS v4 · MDX case studies.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run typecheck  # TypeScript only
```

## Where things live

| What | Where |
|---|---|
| Name, email, links, experience, skills, tools | `lib/site.ts` |
| Case study copy | `content/work/*.mdx` |
| Case study metadata (role, timeline, cover…) | Frontmatter at the top of each `.mdx` |
| Colours, type, spacing, prose styles | `app/globals.css` (`@theme` block + `html.dark` overrides) |
| Theme toggle | `components/ui/ThemeToggle.tsx` |
| Reusable UI | `components/ui/` |
| Case-study blocks (`Figure`, `Callout`, `Outcome`…) | `components/case-study/blocks.tsx` |
| Images | `public/` |
| Portrait | `public/portrait.jpg` |
| Animated 3D backdrop (canvas, no dependencies) | `components/visual/AnimatedBackdrop.tsx` |
| Résumé download | `public/resume.pdf` |

## Theme

Light is the default; the toggle in the header switches to dark and saves the
choice in `localStorage`. First-time visitors follow `prefers-color-scheme`.
All colours are tokens in `app/globals.css` — `html.dark` overrides them, so
components almost never need `dark:` classes.

## Editing a case study

Each file in `content/work/` is Markdown with a small metadata header:

```yaml
---
title: "MUGIL IoT Monitoring"
slug: "iot"            # becomes /work/iot
order: 1               # position on the home page
domain: "Healthcare · IoT"
cover: "/covers/iot-cover.jpg"
summary: "One or two sentences shown on cards."
tags: ["IoT", "Healthcare"]
status: "published"    # set to "draft" to hide without deleting
---
```

Available blocks inside the body:

```mdx
<Figure src="/work/iot/dashboard.png" alt="..." caption="..." />

<Callout label="Key insight">Text.</Callout>

<Steps items={[{ title: "Notice", body: "…" }]} />

<Outcome items={[{ value: "500+", label: "Sensors covered" }]} />

<BeforeAfter before={<>…</>} after={<>…</>} />

<TwoCol aside={<>…</>}>Main text.</TwoCol>

<Draft>Notes for content that still needs writing.</Draft>
```

`Figure` with no `src` renders a labelled placeholder — safe to leave in place
while you gather screenshots.

## Adding images

Drop files in `public/work/iot/` and reference them as `/work/iot/file.png`.
Export at 2× and keep one consistent aspect ratio per project (16:10 recommended).

## Deploy

Live at **https://keerthivasan-portfolio-ten.vercel.app** (Vercel project
`keerthivasan2104s-projects/keerthivasan-portfolio`).

```bash
vercel --prod        # deploy the current directory to production
```

`site.url` in `lib/site.ts` already points at the production domain, so
metadata, the sitemap, and robots stay correct.

## Before you publish

See `CONTENT-GAPS.md` — it lists every placeholder that still needs real content.
