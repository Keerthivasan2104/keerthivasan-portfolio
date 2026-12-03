import type { Metadata } from "next";
import { site } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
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
        className="absolute inset-x-0 top-0 h-[32rem] opacity-50 [mask-image:radial-gradient(ellipse_at_66%_36%,black,transparent_68%)]"
        intensity={0.8}
      />

      <div className="shell relative grid gap-12 pt-12 md:grid-cols-[1.15fr_1fr] md:gap-16 md:pt-20">
        <div>
          <AvailabilityBadge />
          <h1 className="mt-7 display-hero text-ink">Let&rsquo;s talk.</h1>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted">
            The fastest way to reach me is email — I read everything and usually
            reply within a day. Tell me what you&rsquo;re building, what&rsquo;s
            broken, or what role you&rsquo;re hiring for.
          </p>

          <div className="mt-10 border-t border-line pt-6">
            <CopyEmail email={site.email} />
            <p className="mt-4 text-sm text-muted">
              Or copy it manually if your mail client is being difficult.
            </p>
          </div>

          <dl className="mt-10 border-t border-line">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-4"
              >
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="text-sm font-medium text-ink">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="underline-offset-4 hover:text-accent hover:underline"
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0a0b] p-7 text-white md:p-9">
          <div
            aria-hidden
            className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
          />
          <div className="relative">
            <h2 className="display-md text-white">Open to the right problem.</h2>

            <ul className="mt-7 space-y-5">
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
                <li
                  key={item.title}
                  className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
                >
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-7 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/50">
              Based in {site.location}, IST (UTC+5:30), happy to work remotely
              across time zones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
