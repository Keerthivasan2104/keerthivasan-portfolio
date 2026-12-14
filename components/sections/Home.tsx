import Image from "next/image";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { ResumeLink } from "@/components/ui/ResumeLink";

export function HomeSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="shell pb-12 pt-6 md:pb-16 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-start lg:gap-14">
          <h1 className="hero-name display-hero-split text-ink">
            <span className="flex items-center gap-4 md:gap-6">
              <span>Keerthivasan</span>
              <span className="relative block h-[clamp(2.75rem,7vw,6.25rem)] w-[clamp(2.75rem,7vw,6.25rem)] shrink-0 overflow-hidden rounded-[0.6rem] border-[3px] border-white bg-accent-soft shadow-[0_18px_44px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/15 md:rounded-[0.8rem] dark:border-white/25 dark:ring-white/20">
                <Image
                  src="/portrait.jpg"
                  alt=""
                  aria-hidden
                  fill
                  priority
                  sizes="(max-width: 768px) 12vw, 10vw"
                  className="object-cover object-[50%_18%]"
                />
              </span>
            </span>
            <span className="mt-1 block">Annadurai</span>
          </h1>

          <div className="hero-fade lg:pt-5" style={{ animationDelay: "140ms" }}>
            <AvailabilityBadge />

            <p className="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              UI/UX designer with 3+ years of experience in enterprise products
              — designing user-centred systems that simplify complex, role-based
              workflows across healthcare IoT, HRTech, and retail.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="#work" variant="secondary">
                See all projects
              </Button>
              <ResumeLink />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
