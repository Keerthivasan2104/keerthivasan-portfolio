# Content gaps — what still needs your input

The site is content-complete for both case studies: research, personas, IA,
flows, design systems, screens, and outcome metrics all come from the Figma
decks. What remains is mostly personal detail that only you can confirm.

---

## Global

- [ ] **LinkedIn URL** — `lib/site.ts` → `site.linkedin` is a best guess and could not be verified. Replace it with your real profile or remove the link from the footer and contact page.
- [ ] **Production URL** — `lib/site.ts` → `site.url`. Update after your first Vercel deploy so metadata, sitemap, and robots are correct.
- [ ] **Portrait** — optional. The About page currently uses a monogram block; add `public/portrait.jpg` (4:5, ~1200×1500) and swap it in `app/about/page.tsx` if you want a photo.
- [ ] **Testimonials** — the two quotes on the case studies come from the project decks (John Michael, Biomedical Engineer; Store Floor Supervisor, Keerthi Textiles & Retail). Independent quotes from VVASAI colleagues would strengthen the home page.
- [ ] **Résumé** — `public/resume.pdf` is your current file. Re-export it after any change.

---

## IoT case study — `content/work/iot.mdx`

- [ ] **Team and timeline** — the sidebar shows `timeline: "3 months"`; add the team (design lead, engineers, PM) if you want it recorded.
- [ ] **Research sample** — the deck records interviews and a survey but not how many people took part. Add the counts if you have them.
- [ ] **Testing detail** — the reflection mentions late severity-definition changes. Add what was tested and what changed if you want that section longer.

---

## POS case study — `content/work/pos.mdx`

- [ ] **Team and timeline** — both frontmatter fields are blank. Add them if you want the sidebar filled.
- [ ] **Scale** — how many cashiers and branches used the app. The deck has the 3× / 22s / 74s metrics but not the rollout size.

---

## Decisions already made

| Decision | Value |
|---|---|
| Case studies | 2 — IoT and POS |
| Accent | Deep petrol `#0B4F6C` |
| Display font | Instrument Serif |
| Body font | Geist |
| Theme | Light only |
| Contact | `mailto:` + copy-to-clipboard |
| Domain | Vercel subdomain (update `site.url` later) |
