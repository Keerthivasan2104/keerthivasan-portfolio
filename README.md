# Keerthivasan — Portfolio

A single-page, glassmorphism portfolio for a UI/UX designer working on enterprise products.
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
| Project panel colours + detail images | `lib/project-theme.ts` |
| Home, Work, About sections | `components/sections/` |
| Home project panels | `components/work/ProjectPanel.tsx` |
| Floating pill nav + mobile menu + scroll spy | `components/site/Nav.tsx` |
| Contact details + dark footer / Let’s Connect | `components/site/Footer.tsx` |
| Résumé page (`/resume`) | `app/resume/page.tsx` |
| Tool icons (brand logos + monograms) | `components/site/ToolIcon.tsx` |
| Images | `public/` |
| Portrait | `public/portrait.jpg` |
| Case study meta row | `components/case-study/MetaGrid.tsx` |
| Résumé PDF | `public/resume.pdf` |

## Structure

The portfolio is one scrolling page at `/` with four anchor sections:

| Section | Anchor | Contents |
|---|---|---|
| Home | `/#home` | Hero, availability, résumé |
| Work | `/#work` | The two project tiles, linking to full case studies |
| About | `/#about` | Bio, experience timeline, design skills, tools, systems + AI |
| Contact | `/#contact` | Contact details and links inside the closing footer |

Old links still work: `/work`, `/about`, and `/contact` permanently redirect
to their matching sections. The full case studies stay at `/work/iot` and
`/work/pos`. The résumé has its own page at `/resume`, linked from the About
section and the footer.

## Theme

Light is the default; the toggle in the header switches to dark and saves the
choice in `localStorage`. First-time visitors follow `prefers-color-scheme`.
All colours are tokens in `app/globals.css` — `html.dark` overrides them, so
components almost never need `dark:` classes.

The site uses a vivid orange accent (`--color-accent-deep`) with near-black text
on filled buttons, and bold Geist for display headings. Glass surfaces use
`.glass`, `.glass-strong`, and `.glass-pill`: translucent backgrounds, hairline
borders, an inset highlight, and backdrop blur. A fixed `.ambient-bg` layer
adds orange, teal, and green washes behind the page in both themes. Each project
also has its own panel colour in `lib/project-theme.ts` (teal for IoT, green for
POS).

## Editing a case study

Each file in `content/work/` is Markdown with a small metadata header:

```yaml
---
title: "MUGIL IoT Monitoring"
slug: "iot"            # becomes /work/iot
order: 1               # position in the Work section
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

## Adding another project

Drop a new `.mdx` file into `content/work/` with the frontmatter above and give
it an `order`. It appears automatically in the Work section and gets a coloured
hero + next-project card. To give it its own colour and detail image, add an
entry for its `slug` in `lib/project-theme.ts`.

## Adding images

Drop files in `public/work/iot/` and reference them as `/work/iot/file.png`.
Export at 2× and keep one consistent aspect ratio per project (16:10 recommended).

## Deploy

Live at **https://keerthivasan-portfolio-ten.vercel.app** (Vercel project
`keerthivasan2104s-projects/keerthivasan-portfolio`).

The source lives in a **private GitHub repo**,
[`Keerthivasan2104/keerthivasan-portfolio`](https://github.com/Keerthivasan2104/keerthivasan-portfolio),
and Vercel's GitHub app is connected to it. Vercel builds automatically:

| Git event | Result |
|---|---|
| Push to `main` | Production deployment, aliased to the production domain |
| Pull request / other branch | Preview deployment with its own URL |

No GitHub Actions workflow is involved — Vercel's own Git integration does the
build, so there are no secrets or CI config to maintain.

```bash
git push                # deploy production (main)
npm run deploy          # optional: CLI deploy, same as `vercel --prod --yes`
npm run deploy:preview  # optional: CLI preview deploy
```

`site.url` in `lib/site.ts` already points at the production domain, so
metadata, the sitemap, and robots stay correct.

### Access

The repo is **private**, the site is **public**. Deployment Protection is turned
off on the Vercel project (Vercel Authentication, password protection and
Trusted IPs are all disabled), so these open with no login:

- the production domain — https://keerthivasan-portfolio-ten.vercel.app
- per-deployment URLs (`…-<hash>-…vercel.app`)
- preview / branch URLs (`…-git-<branch>-…vercel.app`)

To lock previews down later without touching production, set Deployment
Protection to **Standard Protection** (Project → Settings → Deployment
Protection). Production stays public; preview URLs then require a Vercel login.
Note that preview and deployment URLs also send `X-Robots-Tag: noindex`, so only
the production domain is indexed.

## Before you publish

See `CONTENT-GAPS.md` — it lists every placeholder that still needs real content.
