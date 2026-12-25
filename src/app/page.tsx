import dynamic from "next/dynamic";
import Link from "next/link";

import { ExpandableGrid, type GridItem } from "@/components/expandable-grid";
import { GoodMorningSection } from "@/components/good-morning-section";
import { SocialsGrid } from "@/components/socials-grid";
import { StackRows } from "@/components/stack-rows";
import { CaseStudySticker, ShubhamSignature } from "@/components/stickers";
import { TestimonialsMarquee } from "@/components/testimonials-marquee";
import { WorkAccordion } from "@/components/work-accordion";
import { XHomeProfileHero } from "@/components/x-home-shell";

// Below-the-fold interactive widgets: still SSR'd for zero CLS/SEO, but their
// hydration JS is split out of the critical above-the-fold homepage bundle.
const InsightsChart = dynamic(() =>
  import("@/components/insights-chart").then((m) => m.InsightsChart),
);
const ActivityHeatmap = dynamic(() =>
  import("@/components/activity-heatmap").then((m) => m.ActivityHeatmap),
);
const BookshelfSection = dynamic(() =>
  import("@/components/bookshelf").then((m) => m.BookshelfSection),
);
import { allBooks } from "@/lib/library";
import {
  bookmarks,
  caseStudies,
  certificates,
  featuredCaseStudies,
  site,
  socials,
  ventureTiles,
  workByYear,
} from "@/lib/content";
import { StickerIcon } from "@/components/sticker-icons";

const bookmarkItems: GridItem[] = bookmarks.map((b) => ({
  title: b.title,
  subtitle: b.source,
  href: b.href,
  external: true,
  icon: b.kind,
}));

const certificateItems: GridItem[] = certificates.map((c) => ({
  title: c.title,
  subtitle: `${c.issuer} · ${c.year}`,
  href: c.href,
  external: false,
  icon: c.kind,
}));

export default function HomePage() {
  return (
    <>
      {/* 1. X-Style Above-the-Fold Profile Hero (Cover + Avatar + Bio + Numbers + CTAs) */}
      <XHomeProfileHero />

      {/* 2. Work (Collapsible Year Groups in Notion/Linear Style) */}
      <section id="work" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Work</h2>
          <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
            2024 — 2026
          </span>
        </div>
        <WorkAccordion groups={workByYear} />
      </section>

      {/* 3. Socials (2-Column Hairline Grid with GitHub @sndatarkar) */}
      <section id="socials" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Socials</h2>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10.5px] text-[var(--muted-foreground)] transition-colors hover:underline hover:underline-offset-2"
          >
            github.com/sndatarkar ↗
          </a>
        </div>
        <SocialsGrid items={socials} />
      </section>

      {/* 4. Case Studies (2x2 Notion/Linear Feature Grid with Brand Palette Badges) */}
      <section id="case-studies" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Case Studies</h2>
          <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
            Featured receipts
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
          {featuredCaseStudies.map((study, idx) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className={`group flex items-start gap-3.5 px-4 py-4 transition-colors hover:bg-[var(--accent)] ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""}`}
            >
              <div className="mt-0.5 shrink-0 transition-transform duration-150 group-hover:scale-[1.03]">
                <CaseStudySticker kind={study.sticker} className="size-9" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[13.5px] font-semibold text-[var(--foreground)] transition-colors group-hover:underline group-hover:underline-offset-2">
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
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {study.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/work"
          className="group flex items-center justify-center gap-1.5 border-t border-[var(--border)] py-3 text-[12.5px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
        >
          <span>See all {caseStudies.length} case studies</span>
          <span
            className="font-mono text-xs transition-transform duration-150 inline-block group-hover:scale-[1.075]"
            aria-hidden
          >
            ↗
          </span>
        </Link>
      </section>

      {/* 5. Stack (01..04 Numbered Notion/Linear Property Rows) */}
      <StackRows />

      {/* 6. Good morning ! Editorial Bio with Swappable Corner Mascots */}
      <GoodMorningSection />

      {/* 7. Ventures & Partners */}
      <section className="section-band">
        <div className="section-header-bar">
          <h2 className="section-heading">Ventures &amp; Partners</h2>
        </div>

        <div className="flex flex-col justify-between gap-6 px-5 py-5 sm:flex-row sm:items-end">
          <div>
            <p className="max-w-sm text-[13px] leading-relaxed text-[var(--muted-foreground)]">
              You just scrolled to the studio desk. The companies I build, advise,
              and grow:
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {ventureTiles.map((tile) => {
                const tileEl = (
                  <span className="pn-btn-secondary size-12 rounded-[10px]">
                    <StickerIcon name={tile.icon} className="size-8" />
                  </span>
                );

                return tile.external ? (
                  <a
                    key={tile.name}
                    href={tile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${tile.name} — ${tile.role}`}
                    aria-label={`${tile.name} — ${tile.role}`}
                  >
                    {tileEl}
                  </a>
                ) : (
                  <Link
                    key={tile.name}
                    href={tile.href}
                    title={`${tile.name} — ${tile.role}`}
                    aria-label={`${tile.name} — ${tile.role}`}
                  >
                    {tileEl}
                  </Link>
                );
              })}

              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Work with Shubham — Book a call"
                aria-label="Work with Shubham — Book a call"
                className="pn-btn-secondary size-12 rounded-[10px] text-lg"
              >
                +
              </a>
            </div>

            <div className="mt-2.5 flex items-center gap-2.5">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Book a coffee chat"
                aria-label="Book a coffee chat"
                className="pn-btn-secondary relative size-12 rounded-[10px]"
              >
                <StickerIcon name="coffee" className="size-6" />
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[#FE5100] text-[10px] font-bold text-white">
                  +
                </span>
              </a>

              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub — github.com/sndatarkar"
                aria-label="GitHub — github.com/sndatarkar"
                className="pn-btn-secondary relative size-12 rounded-[10px]"
              >
                <StickerIcon name="github" className="size-6" />
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[#4AB765] text-[9px] font-bold text-[#0F1111]">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="self-end text-[var(--muted-foreground)]/80">
            <ShubhamSignature className="h-14 w-32" />
          </div>
        </div>
      </section>

      {/* 8. Insights */}
      <InsightsChart />

      {/* 9. Activity Heatmap */}
      <ActivityHeatmap />

      {/* 10. Community */}
      <TestimonialsMarquee />

      {/* 11. Interactive Bookshelf */}
      <BookshelfSection allBooksCount={allBooks.length} />

      {/* 12. Bookmarks */}
      <ExpandableGrid
        id="bookmarks"
        heading="Bookmarks"
        items={bookmarkItems}
        initialCount={4}
        expandLabel={`View all ${bookmarkItems.length} bookmarks`}
      />

      {/* 13. Certificates */}
      <ExpandableGrid
        id="certificates"
        heading="Certificates"
        items={certificateItems}
        initialCount={4}
        expandLabel={`View all ${certificateItems.length} certifications`}
      />
    </>
  );
}
