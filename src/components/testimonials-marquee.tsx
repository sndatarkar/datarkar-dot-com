import Link from "next/link";

import { testimonials, type TestimonialItem } from "@/lib/content";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="mx-1.5 flex w-[300px] shrink-0 flex-col justify-between border border-[var(--border)] bg-[var(--background)]/90 p-4 sm:w-[325px]">
      <p className="line-clamp-3 text-[13px] leading-relaxed text-[var(--foreground)]/85">
        {item.quote}
      </p>
      <div className="mt-4 flex items-center gap-2.5">
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] font-mono text-[10px] font-semibold text-[#0a0a0a]"
          style={{ backgroundColor: item.accent }}
          aria-hidden
        >
          {item.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-semibold text-[var(--foreground)]">
            {item.name}
          </p>
          <p className="truncate font-mono text-[10.5px] text-[var(--muted-foreground)]">
            {item.role} · {item.company}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsMarquee() {
  const mid = Math.ceil(testimonials.length / 2);
  const rowA = testimonials.slice(0, mid);
  const rowB = testimonials.slice(mid);

  return (
    <section id="community" className="section-band scroll-mt-16 overflow-hidden">
      <div className="section-header-bar">
        <h2 className="section-heading">Community</h2>
      </div>

      <div className="blueprint-bg marquee-wrap relative space-y-3 overflow-hidden py-4">
        {/* Soft horizontal edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--background)] to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--background)] to-transparent"
          aria-hidden
        />

        {/* Row 1 -> Left */}
        <div className="marquee-track-left">
          {[...rowA, ...rowA].map((item, idx) => (
            <TestimonialCard key={`rowA-${item.name}-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2 -> Right */}
        <div className="marquee-track-right">
          {[...rowB, ...rowB].map((item, idx) => (
            <TestimonialCard key={`rowB-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <Link
        href="/testimonials"
        className="group flex items-center justify-center gap-1.5 border-t border-[var(--border)] py-3 text-[12.5px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)]/35 hover:text-[var(--foreground)]"
      >
        <span>View all {testimonials.length} testimonials</span>
        <span
          className="font-mono text-xs transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        >
          ↗
        </span>
      </Link>
    </section>
  );
}
