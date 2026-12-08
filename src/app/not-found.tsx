import Link from "next/link";

import { site } from "@/lib/content";

export default function NotFound() {
  return (
    <section className="flex min-h-[68vh] flex-col justify-center px-5 py-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FE5100]">
        Error // 404
      </p>
      <h1 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-[46px]">
        This page went off-brief.
      </h1>
      <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
        The link is broken, the page moved, or someone shipped without telling
        me. Either way, the good stuff is still one click away.
      </p>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <Link href="/" className="pn-btn-primary h-9 px-4 text-[12.5px]">
          Back home →
        </Link>
        <Link href="/work" className="pn-btn-secondary h-9 px-4 text-[12.5px]">
          See case studies
        </Link>
      </div>

      <div className="mt-14 flex items-center gap-4 border-t border-[var(--border)] pt-5">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
          {site.name}
        </span>
        <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
        <span className="font-mono text-[12px] font-medium text-[var(--muted-foreground)]">
          {site.alias}
        </span>
      </div>
    </section>
  );
}
