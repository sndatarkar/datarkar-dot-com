import Link from "next/link";

import { ActivityHeatmap } from "@/components/activity-heatmap";
import { BookshelfSection } from "@/components/bookshelf";
import { ExpandableGrid, type GridItem } from "@/components/expandable-grid";
import { GoodMorningSection } from "@/components/good-morning-section";
import { InsightsChart } from "@/components/insights-chart";
import { SocialsGrid } from "@/components/socials-grid";
import { StackRows } from "@/components/stack-rows";
import { CaseStudySticker, ShubhamSignature } from "@/components/stickers";
import { TestimonialsMarquee } from "@/components/testimonials-marquee";
import { WorkAccordion } from "@/components/work-accordion";
import { XHomeProfileHero } from "@/components/x-home-shell";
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

      {/* 3. Socials (2-Column Hairline Grid with GitHub @thekalamwala) */}
      <section id="socials" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Socials</h2>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10.5px] text-[var(--muted-foreground)] transition-colors hover:text-[#FE5100]"
          >
            github.com/thekalamwala ↗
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
              className={`group flex items-start gap-3.5 px-4 py-4 transition-colors hover:bg-[var(--card)]/60 ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""}`}
            >
              <div className="mt-0.5 shrink-0 transition-transform duration-150 group-hover:-rotate-3 group-hover:scale-105">
                <CaseStudySticker kind={study.sticker} className="size-9" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[13.5px] font-semibold text-[var(--foreground)] transition-colors group-hover:text-[#FE5100]">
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
          className="group flex items-center justify-center gap-1.5 border-t border-[var(--border)] py-3 text-[12.5px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--card)]/60 hover:text-[var(--foreground)]"
        >
          <span>See all {caseStudies.length} case studies</span>
          <span
            className="font-mono text-xs transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                  <span
                    style={{ backgroundColor: tile.bg, color: tile.fg }}
                    className="flex size-12 items-center justify-center rounded-2xl border border-black/10 font-mono text-sm font-bold tracking-tight shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    {tile.short}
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
                className="flex size-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--card)] text-lg text-[var(--muted-foreground)] transition-all hover:-translate-y-0.5 hover:border-[#FE5100] hover:text-[#FE5100]"
              >
                +
              </a>
            </div>

            <div className="mt-2.5 flex items-center gap-2.5">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Book a coffee chat on Book A Sloth"
                aria-label="Book a coffee chat on Book A Sloth"
                className="relative flex size-12 items-center justify-center rounded-2xl border border-black/15 bg-[#FFCC1C] text-[#0F1111] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
                  <path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M8 5.5c0-1 .8-1.5.8-2.5M12 5.5c0-1 .8-1.5.8-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[#FE5100] text-[10px] font-bold text-white shadow">
                  +
                </span>
              </a>

              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub — github.com/thekalamwala"
                aria-label="GitHub — github.com/thekalamwala"
                className="relative flex size-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--foreground)] shadow-sm transition-transform hover:-translate-y-0.5 hover:border-[#4AB765]"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="size-5" aria-hidden>
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.72 1.22 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 10 2Z"
                  />
                </svg>
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[#4AB765] text-[9px] font-bold text-[#0F1111] shadow">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="self-end text-[var(--muted-foreground)]/80">
            <ShubhamSignature className="h-12 w-32" />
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
      <BookshelfSection />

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
