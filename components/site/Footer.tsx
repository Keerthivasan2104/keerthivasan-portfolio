import Link from "next/link";
import { footerNav, site } from "@/lib/site";

const socials = [
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}`, external: false },
  { label: "Phone", href: `tel:${site.phoneHref}`, external: false },
];

export function Footer() {
  return (
    <footer className="px-3 pb-3 pt-16 md:px-5 md:pb-5 md:pt-24">
      <div className="relative mx-auto max-w-[86rem] overflow-hidden rounded-[2rem] bg-[#0a0a0b] px-6 py-10 text-white md:rounded-[2.5rem] md:px-12 md:py-14">
        <div
          aria-hidden
          className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
        />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <p className="max-w-xs text-sm leading-relaxed text-white/55">
              {site.availability}. Based in {site.location.split(",")[0]}, working
              with teams anywhere.
            </p>

            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-white/55">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={site.resume}
                    download
                    className="transition-colors hover:text-white"
                  >
                    Résumé
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="group mt-14 block border-t border-white/10 pt-8 md:mt-20"
          >
            <span className="display-xl text-white transition-colors duration-300 group-hover:text-accent-deep">
              Let&rsquo;s connect
            </span>
            <span className="mt-4 block text-base text-white/55 transition-colors group-hover:text-white">
              {site.email}
            </span>
          </a>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="transition-colors hover:text-white"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <p>Designed and built by hand.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
