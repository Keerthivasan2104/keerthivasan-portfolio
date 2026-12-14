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
      <div className="mx-auto max-w-3xl">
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
      </div>
    </section>
  );
}
