import type { Metadata } from "next";
import { site } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmail } from "@/components/site/CopyEmail";
import { AnimatedBackdrop } from "@/components/visual/AnimatedBackdrop";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Keerthivasan Annadurai — UI/UX and product designer available for full-time roles and select freelance projects.",
};

const details = [
  { label: "LinkedIn", value: "keerthivasan-annadurai", href: site.linkedin, external: true },
  { label: "Phone", value: site.phone, href: `tel:${site.phoneHref}`, external: false },
  { label: "Location", value: site.location, href: undefined, external: false },
];

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden">
      <AnimatedBackdrop
        className="absolute inset-x-0 top-0 h-[30rem] opacity-50 [mask-image:radial-gradient(ellipse_at_64%_38%,black,transparent_68%)]"
        intensity={0.8}
      />

      <div className="shell relative grid gap-14 pt-14 md:grid-cols-[1.2fr_1fr] md:gap-20 md:pt-20">
        <div>
          <Reveal>
            <AvailabilityBadge />
            <h1 className="mt-6 display-xl text-ink">
              Let&rsquo;s <em className="italic text-accent">talk</em>.
            </h1>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted">
              The fastest way to reach me is email — I read everything and usually
              reply within a day. Tell me what you&rsquo;re building, what&rsquo;s
              broken, or what role you&rsquo;re hiring for.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 rounded-2xl border border-line bg-surface p-6 md:p-8">
              <p className="eyebrow">Email</p>
              <div className="mt-3">
                <CopyEmail email={site.email} />
              </div>
              <p className="mt-4 text-xs text-muted">
                Or copy it manually if your mail client is being difficult.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-4"
                >
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="text-sm text-ink">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="underline-offset-4 hover:text-accent hover:underline"
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.value}
                        {item.external ? " ↗" : ""}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="rounded-3xl bg-accent-soft p-7 md:p-8">
            <p className="eyebrow">Currently</p>
            <h2 className="mt-3 display-md text-ink">
              Open to the right problem.
            </h2>

            <ul className="mt-6 space-y-4">
              {[
                {
                  title: "Full-time roles",
                  body: "UI/UX or product design in SaaS, HRTech, or enterprise software.",
                },
                {
                  title: "Freelance projects",
                  body: "Design systems, dashboards, or untangling an existing product.",
                },
                {
                  title: "Not available for",
                  body: "Unpaid trials, spec work, or anything that needs a logo by Friday.",
                },
              ].map((item) => (
                <li key={item.title} className="border-t border-accent/15 pt-4">
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-accent/15 pt-5">
              <p className="text-xs leading-relaxed text-muted">
                Based in {site.location} · IST (UTC+5:30) · Happy to work
                remotely across time zones.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
