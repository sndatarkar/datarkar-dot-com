import type { Metadata } from "next";
import Link from "next/link";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { site, testimonials } from "@/lib/content";
import { StickerIcon } from "@/components/sticker-icons";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What founders, agency partners, and marketing leaders say about working with Shubham Datarkar.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeroBanner
        backHref="/"
        backLabel="Testimonials"
        title="What people said."
        subtitle="Verified notes from founders, marketing leads & agency partners"
        description="Unfiltered feedback from the teams I've built SEO engines, paid acquisition funnels, brand campaigns, and internet products alongside."
        statusLabel={`${testimonials.length} notes`}
        statusColor="#FF4D93"
        emblemBg="#FFFFFF"
        emblemText="“”"
        emblemIcon={<StickerIcon name="quote" className="size-10" />}
        metaLine="Founders · Marketing Heads · Agency Partners"
        primaryCta={{ label: "Work together", href: site.bookingUrl, external: true }}
        tabs={[
          { label: "All Testimonials", href: "#all-notes", active: true },
          { label: "View Case Studies", href: "/work" },
        ]}
      />

      <section id="all-notes" className="section-band blueprint-bg scroll-mt-16">
        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
          {testimonials.map((item, idx) => (
            <article
              key={`${item.name}-${idx}`}
              className={`flex flex-col justify-between bg-[var(--paper)] p-5 ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""}`}
            >
              <p className="pn-bubble p-3.5 text-[13.5px] leading-relaxed text-[var(--foreground)]/90">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[var(--ink)] font-mono text-[10px] font-bold text-[#0F1111]"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-[var(--foreground)]">
                      {item.name}
                    </p>
                    <p className="truncate font-mono text-[10.5px] text-[var(--muted-foreground)]">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </div>

                {item.caseStudySlug && (
                  <Link
                    href={`/work/${item.caseStudySlug}`}
                    className="pn-chip shrink-0 font-mono text-[11px]"
                  >
                    Case study ↗
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band flex flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row">
        <div>
          <p className="text-[14px] font-semibold text-[var(--foreground)]">
            Building something that needs sharper positioning or compounding growth?
          </p>
          <p className="text-[12.5px] text-[var(--muted-foreground)]">
            {site.availability}. Let&apos;s talk through your funnel.
          </p>
        </div>
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pn-btn-primary h-9 shrink-0 px-4 text-[12.5px]"
        >
          Book a call ↗
        </a>
      </section>
    </>
  );
}
