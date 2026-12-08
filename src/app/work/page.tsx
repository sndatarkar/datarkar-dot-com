import type { Metadata } from "next";
import Link from "next/link";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { CaseStudySticker } from "@/components/stickers";
import { WorkAccordion } from "@/components/work-accordion";
import { caseStudies, site, stats, workByYear } from "@/lib/content";
import { StickerIcon } from "@/components/sticker-icons";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Selected case studies, growth systems, SEO architectures, and ventures built by Shubham Datarkar.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeroBanner
        backHref="/"
        backLabel="Work & Case Studies"
        title="Shipped Work"
        subtitle="Write sharp. Ship systems. Compound."
        description="Real client funnels, local SEO engines, ad-copy testing matrices, and internet ventures — every single one backed by measured before-and-after numbers."
        statusLabel={`${caseStudies.length} case studies`}
        statusColor="#4AB765"
        emblemBg="#FFFFFF"
        emblemText="WK"
        emblemIcon={<StickerIcon name="folder" className="size-10" />}
        metaLine="20+ websites shipped · 30+ campaigns · 3.1x avg lift"
        primaryCta={{ label: "Book a call", href: site.bookingUrl, external: true }}
        tabs={[
          { label: "All Case Studies", href: "#catalog", active: true },
          { label: "Stats", href: "#stats" },
          { label: "Timeline Archive", href: "#archive" },
        ]}
      />

      <section id="stats" className="section-band scroll-mt-16">
        <div className="grid grid-cols-2 divide-y divide-[var(--border)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-4">
              <p className="text-[22px] font-bold tracking-tight text-[var(--foreground)]">
                {s.value}
              </p>
              <p className="mt-0.5 text-[12px] font-medium text-[var(--foreground)]/85">
                {s.label}
              </p>
              <p className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                {s.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="catalog" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">All Case Studies</h2>
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
            {caseStudies.length} shipped
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
          {caseStudies.map((study, idx) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className={`group flex items-start gap-3.5 px-4 py-5 transition-colors hover:bg-[var(--accent)] ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""}`}
            >
              <div className="mt-0.5 shrink-0 transition-transform duration-150 group-hover:-rotate-3 group-hover:scale-105">
                <CaseStudySticker kind={study.sticker} className="size-9" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14px] font-semibold text-[var(--foreground)] transition-colors group-hover:underline group-hover:underline-offset-2">
                    {study.client}
                  </h3>
                  {study.badge && (
                    <span
                      style={{
                        backgroundColor: `${study.badgeColor}22`,
                        color: study.badgeColor,
                      }}
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold leading-none"
                    >
                      {study.badge}
                    </span>
                  )}
                </div>

                <p className="mt-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                  {study.sector} · {study.timeline}
                </p>

                <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {study.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {study.services.map((srv) => (
                    <span
                      key={srv}
                      className="rounded-md border border-[var(--border)] bg-[var(--card-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="archive" className="section-band scroll-mt-16">
        <div className="section-header-bar">
          <h2 className="section-heading">Timeline Archive</h2>
        </div>
        <WorkAccordion groups={workByYear} />
      </section>
    </>
  );
}
