import { footerNav, site } from "@/lib/site";
import { SectionLink } from "@/components/site/SectionLink";
import { CopyEmail } from "@/components/site/CopyEmail";
import { ThanjavurTime } from "@/components/site/ThanjavurTime";

const details = [
  {
    label: "LinkedIn",
    value: "keerthivasan-annadurai",
    href: site.linkedin,
    external: true,
  },
  {
    label: "WhatsApp and phone",
    value: site.phone,
    href: `https://wa.me/${site.phoneHref.replace(/\D/g, "")}`,
    external: true,
  },
  { label: "Location", value: site.location, href: undefined, external: false },
];

export function Footer() {
  return (
    <footer id="contact" className="pt-16 md:pt-24">
      <div className="shell pb-3 md:pb-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0b]/95 px-6 py-10 text-white shadow-[0_50px_120px_-70px_rgba(0,0,0,0.95)] backdrop-blur-2xl md:rounded-[2.5rem] md:px-12 md:py-14">
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-accent-deep/20 blur-3xl"
          />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <p className="flex items-center gap-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/50">
                <span className="availability-dot h-2 w-2 shrink-0 rounded-full bg-accent-deep" />
                {site.availability}
                <span className="hidden sm:inline">
                  · {site.location.split(",")[0]}
                </span>
              </p>

              <nav aria-label="Footer">
                <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-white/55">
                  {footerNav.map((item) => (
                    <li key={item.href}>
                      <SectionLink
                        href={item.href}
                        className="inline-block transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
                      >
                        {item.label}
                      </SectionLink>
                    </li>
                  ))}
                  <li>
                    <a
                      href={site.resume}
                      download
                      className="inline-block transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
                    >
                      Résumé
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="mt-12 md:mt-16">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-end justify-between gap-6"
              >
                <span className="display-mega text-white transition-colors duration-300 group-hover:text-accent-deep">
                  Let&rsquo;s Connect
                </span>
                <span
                  aria-hidden
                  className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-deep text-xl text-on-accent transition-transform duration-500 group-hover:rotate-45 md:h-16 md:w-16 md:text-2xl"
                >
                  ↗
                </span>
              </a>
            </div>

            <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:mt-12 md:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] lg:items-start lg:gap-16">
              <div>
                <p className="max-w-md text-sm leading-relaxed text-white/60 md:text-[0.9375rem]">
                  The fastest way to reach me is WhatsApp and Email — I usually
                  reply within a day.
                </p>
                <div className="mt-6">
                  <CopyEmail email={site.email} tone="dark" />
                </div>
              </div>

              <dl className="self-start">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 py-3.5 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/40">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-white/85">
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

            <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {new Date().getFullYear()} {site.name}
              </p>
              <ThanjavurTime />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
