import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { CaseStudySticker } from "@/components/stickers";
import { caseStudies, getCaseStudy, getNextCaseStudy, site } from "@/lib/content";

type PageParams = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return { title: "Case study not found" };
  }

  const title = `${study.client} — ${study.metric.value} ${study.metric.label}`;

  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${title} — Shubham Datarkar`,
      description: study.summary,
      url: `/work/${study.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.client} — ${study.metric.value}`,
      description: study.summary,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const next = getNextCaseStudy(study.slug);

  return (
    <article className="flex flex-col gap-y-4">
      <PageHeroBanner
        backHref="/work"
        backLabel={`Work / ${study.client}`}
        title={study.client}
        subtitle={study.title}
        description={study.summary}
        statusLabel={`${study.metric.value} ${study.metric.label}`}
        statusColor={study.badgeColor}
        emblemBg="#1A1D24"
        emblemIcon={<CaseStudySticker kind={study.sticker} className="size-10" />}
        metaLine={`${study.sector} · ${study.timeline} · ${study.budget}`}
        primaryCta={{ label: "Book similar growth", href: site.bookingUrl, external: true }}
        tabs={[
          { label: "Overview", href: "#overview", active: true },
          { label: "Execution", href: "#execution" },
          { label: "Results", href: "#results" },
          { label: "Takeaway", href: "#takeaway" },
        ]}
      />

      {/* 4-Column Meta Strip */}
      <section id="overview" className="section-band scroll-mt-16">
        <dl className="grid grid-cols-2 divide-y divide-[var(--border)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
              Headline result
            </dt>
            <dd
              style={{ color: study.badgeColor }}
              className="mt-1 text-[17px] font-bold"
            >
              {study.metric.value}
            </dd>
            <p className="text-[11px] text-[var(--muted-foreground)]">
              {study.metric.label}
            </p>
          </div>
          <div className="px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
              Timeline
            </dt>
            <dd className="mt-1 text-[13.5px] font-semibold text-[var(--foreground)]">
              {study.timeline}
            </dd>
          </div>
          <div className="px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
              Investment
            </dt>
            <dd className="mt-1 text-[13.5px] font-semibold text-[var(--foreground)]">
              {study.budget}
            </dd>
          </div>
          <div className="px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
              Scope
            </dt>
            <dd className="mt-1 text-[12px] font-medium text-[var(--foreground)]">
              {study.services.join(" · ")}
            </dd>
          </div>
        </dl>
      </section>

      {/* Problem & Approach */}
      <section className="section-band">
        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#FE5100]">
              01 · The Problem
            </p>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--foreground)]/90">
              {study.problem}
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#269CEF]">
              02 · The Approach
            </p>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--foreground)]/90">
              {study.approach}
            </p>
          </div>
        </div>
      </section>

      {/* Execution Steps */}
      <section id="execution" className="section-band scroll-mt-16">
        <div className="section-header-bar">
          <h2 className="section-heading">Execution</h2>
        </div>
        <ol className="divide-y divide-[var(--border)]">
          {study.execution.map((step, i) => (
            <li key={step} className="flex items-start gap-3.5 px-5 py-3.5">
              <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#FE5100]">
                0{i + 1}
              </span>
              <p className="text-[13.5px] leading-relaxed text-[var(--foreground)]/90">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Measured Results Table */}
      <section id="results" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Measured Results</h2>
          <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
            Before → After
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--card-subtle)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
                <th className="px-5 py-2.5 font-medium">Metric</th>
                <th className="px-4 py-2.5 font-medium">Before</th>
                <th className="px-4 py-2.5 font-medium">After</th>
                <th className="px-5 py-2.5 text-right font-medium">Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {study.results.map((row) => (
                <tr key={row.kpi} className="hover:bg-[var(--card)]/40">
                  <td className="px-5 py-3 font-medium text-[var(--foreground)]">
                    {row.kpi}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-[var(--muted-foreground)]">
                    {row.before}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] font-semibold text-[var(--foreground)]">
                    {row.after}
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-[12px] font-semibold text-[#4AB765]">
                    {row.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lesson & Client Quote */}
      <section id="takeaway" className="section-band blueprint-bg scroll-mt-16 p-5">
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--background)] p-5">
          <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#FFCC1C]">
            What actually moved the needle
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--foreground)]/90">
            {study.lesson}
          </p>

          {study.quote && (
            <blockquote className="mt-5 border-t border-[var(--border)] pt-4">
              <p className="text-[16px] font-semibold leading-snug text-[var(--foreground)]">
                &ldquo;{study.quote.text}&rdquo;
              </p>
              <footer className="mt-2 font-mono text-[11px] text-[var(--muted-foreground)]">
                — {study.quote.author}, {study.quote.role}
              </footer>
            </blockquote>
          )}
        </div>
      </section>

      {/* Next Case Study & CTA */}
      <section className="section-band">
        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Link
            href={`/work/${next.slug}`}
            className="group flex items-center justify-between p-5 transition-colors hover:bg-[var(--card)]/60"
          >
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
                Next case study
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[var(--foreground)] group-hover:text-[#FE5100]">
                {next.client}
              </p>
              <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                {next.metric.value} {next.metric.label}
              </p>
            </div>
            <span className="font-mono text-sm text-[var(--muted-foreground)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--foreground)]">
              →
            </span>
          </Link>

          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-5 transition-colors hover:bg-[var(--card)]/60"
          >
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#FE5100]">
                Want similar results?
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[var(--foreground)]">
                Book a 20-minute strategy call
              </p>
              <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                bookasloth.com/sndatarkar
              </p>
            </div>
            <span className="font-mono text-sm text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--foreground)]">
              ↗
            </span>
          </a>
        </div>
      </section>
    </article>
  );
}
