import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 display-xl text-ink">This page went missing.</h1>
      <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-muted">
        The link is broken or the page moved. The case studies are still where you
        left them.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-accent-deep px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
        >
          Back home
        </Link>
        <Link
          href="/#work"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/25"
        >
          View work
        </Link>
      </div>
    </section>
  );
}
