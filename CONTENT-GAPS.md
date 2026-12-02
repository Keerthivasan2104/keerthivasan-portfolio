# Content gaps — what still needs your input

Everything marked with an amber **"Draft — needs your input"** box on the site is
listed here. Nothing below is fabricated; the structure and the parts that come
from your résumé are real, the rest is waiting for you.

---

## Global

- [ ] **LinkedIn URL** — `lib/site.ts` → `site.linkedin` is a best guess and could not be verified. Replace it with your real profile or remove the link from the footer and contact page.
- [ ] **Production URL** — `lib/site.ts` → `site.url`. Update after your first Vercel deploy so metadata, sitemap, and robots are correct.
- [ ] **Portrait** — add `public/portrait.jpg` (4:5, ~1200×1500) and swap the monogram block in `app/about/page.tsx`.
- [ ] **Testimonials** — not built yet. Get 2–3 short quotes from VVASAI colleagues/manager, then add a section on the home page.
- [ ] **Résumé** — `public/resume.pdf` is your current file. Re-export it after any change.

---

## IoT case study — `content/work/iot.mdx`

- [ ] **Who it was for** — confirm the real roles (facility/biomedical technician, ward staff, administrator?) and how many people used each.
- [ ] **Research and framing** — what you actually did: site visits, interviews, shadowing, reviewing the old system, competitor scan.
- [ ] **Building the system** — the real component list, and whether you shipped a Figma library, tokens, or written handoff docs.
- [ ] **What we learned from testing** — what users got wrong and what you changed. Informal testing is fine — say so honestly.
- [ ] **Outcome metrics** — replace the three placeholders with anything defensible: time to acknowledge, buildings onboarded, reduction in manual checks, adoption.
- [ ] **Images** — every `<Figure>` needs a real `src`:
  - IA diagram (Building → Floor → Room → Sensor)
  - Sensor card anatomy
  - Alert lifecycle flow
  - Component library / states
  - Dashboard, alert state, sensor detail, history

---

## POS case study — `content/work/pos.mdx`

- [ ] **Who it was for** — correct the roles and add rough counts (how many cashiers, how many branches).
- [ ] **What we heard** — how many people you spoke to, whether you watched anyone use the till, and a before screenshot if you have one.
- [ ] **Inventory across branches** — the real actions (transfer, adjust, receive), permissions, and empty/error states.
- [ ] **Designing the system** — the components you actually built and whether there was a library or handoff doc.
- [ ] **Outcome metrics** — checkout time, taps per sale, branches live, stock discrepancies, training time. A quote from a cashier counts as evidence.
- [ ] **Images**:
  - Before/after sitemap
  - Billing screen
  - Payment flow
  - Inventory by branch
  - Component set across form factors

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
