import { footerNav, site } from "@/lib/site";
import { SectionLink } from "@/components/site/SectionLink";

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0H13v1.7h.05c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.45 2.4 4.45 5.5V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.57-2.3 3.2V21h-4V9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 7.4 5.3a2 2 0 0 0 2.2 0L20.5 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M6.5 3.5h3l1.2 4-2 1.4a13 13 0 0 0 5.4 5.4l1.4-2 4 1.2v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", href: site.linkedin, external: true, icon: LinkedInIcon },
  { label: "Email", href: `mailto:${site.email}`, external: false, icon: MailIcon },
  { label: "Phone", href: `tel:${site.phoneHref}`, external: false, icon: PhoneIcon },
];

export function Footer() {
  return (
    <footer className="pt-16 md:pt-24">
      <div className="shell pb-3 md:pb-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0b]/95 px-6 py-10 text-white shadow-[0_50px_120px_-70px_rgba(0,0,0,0.95)] backdrop-blur-2xl md:rounded-[2.5rem] md:px-12 md:py-14">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-accent-deep/20 blur-3xl"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <ul className="flex items-center gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      title={social.label}
                      {...(social.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-deep hover:bg-accent-deep hover:text-on-accent"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>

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

          <div className="mt-14 md:mt-20">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/50">
              {site.availability} · {site.location.split(",")[0]}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-4 flex items-end justify-between gap-6"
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

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <p className="hidden sm:block">{site.email}</p>
            <p>Designed and built by hand.</p>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
