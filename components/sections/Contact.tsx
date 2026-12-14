import { site } from "@/lib/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { CopyEmail } from "@/components/site/CopyEmail";

const details = [
  {
    label: "LinkedIn",
    value: "keerthivasan-annadurai",
    href: site.linkedin,
    external: true,
  },
  {
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phoneHref}`,
    external: false,
  },
  { label: "Location", value: site.location, href: undefined, external: false },
];

export function ContactSection() {
  return (
    <section id="contact" className="shell py-16 md:py-24">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="glass rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
          <AvailabilityBadge />
          <h2 className="mt-6 display-xl text-ink">Let&rsquo;s talk.</h2>
          <p className="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-muted">
            The fastest way to reach me is email — I read everything and usually
            reply within a day. Tell me what you&rsquo;re building, what&rsquo;s
            broken, or what role you&rsquo;re hiring for.
          </p>

          <div className="mt-8 rounded-2xl border border-line/70 bg-surface/45 p-5">
            <CopyEmail email={site.email} />
            <p className="mt-4 text-sm text-muted">
              Or copy it manually if your mail client is being difficult.
            </p>
          </div>

          <dl className="mt-8 border-t border-line/70">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line/70 py-4"
              >
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="text-sm font-medium text-ink">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="underline-offset-4 transition-colors hover:text-accent hover:underline"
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

        <div className="relative self-start overflow-hidden rounded-[2rem] bg-[#0a0a0b] p-7 text-white shadow-[0_40px_90px_-55px_rgba(0,0,0,0.9)] ring-1 ring-white/10 md:rounded-[2.5rem] md:p-10">
          <div
            aria-hidden
            className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent-deep/25 blur-3xl"
          />

          <div className="relative">
            <h3 className="display-md text-white">Open to the right problem.</h3>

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
