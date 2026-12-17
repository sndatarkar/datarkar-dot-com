import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { ShubhamSignature } from "@/components/stickers";
import { StickerIcon } from "@/components/sticker-icons";
import {
  aboutIntro,
  capabilities,
  companies,
  experience,
  principles,
  site,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, ventures, operating principles, and career timeline of Shubham Datarkar — Founder, Marketer & Copywriter from Nagpur, India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeroBanner
        backHref="/"
        backLabel="About"
        title={site.name}
        subtitle={`${site.alias} · ${site.role}`}
        description={`${site.description} Nine years across creative copywriting, technical SEO, performance marketing, and shipping internet products — from an IPL TVC for Disney+ Hotstar to SaaS platforms built from scratch.`}
        statusLabel={site.availability}
        statusColor="#4AB765"
        emblemBg="#FFFFFF"
        emblemIcon={
          <Image
            src="/logos/sd-heritage-bolt.png"
            alt="Shubham Datarkar EST 1995 Heritage Crest"
            width={56}
            height={56}
            className="size-14 object-contain"
          />
        }
        metaLine={`${site.location} · github.com/thekalamwala · ${site.email}`}
        primaryCta={{ label: "Book a call", href: site.bookingUrl, external: true }}
        copyValue={site.email}
        copyLabel="Copy email"
        tabs={[
          { label: "Intro", href: "#intro", active: true },
          { label: "Ventures", href: "#ventures" },
          { label: "Principles", href: "#principles" },
          { label: "Experience", href: "#experience" },
          { label: "Capabilities", href: "#capabilities" },
        ]}
      />

      {/* Intro */}
      <section id="intro" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Hi, I&apos;m Shubham</h2>
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
            {site.location}
          </span>
        </div>

        <div className="space-y-3.5 px-5 py-5 text-[13.5px] leading-[1.7] text-[var(--foreground)]/90">
          {aboutIntro.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>

        <dl className="grid grid-cols-1 border-t border-[var(--border)] sm:grid-cols-2">
          {aboutIntro.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`border-b border-[var(--border)] px-5 py-3 ${idx % 2 === 1 ? "sm:border-l" : ""}`}
            >
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                {fact.label}
              </dt>
              <dd className="mt-0.5 text-[13px] font-semibold text-[var(--foreground)]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="flex flex-wrap items-center gap-x-2 gap-y-2 px-5 py-4 text-[13px] text-[var(--muted-foreground)]">
          <span>{aboutIntro.hangoutsLead}</span>
          {aboutIntro.hangouts.map((place) => (
            <span key={place.name} className="pn-chip">
              <StickerIcon name={place.icon} className="size-4" />
              {place.name}
            </span>
          ))}
          <span>{aboutIntro.hangoutsTail}</span>
        </p>
      </section>

      {/* Ventures */}
      <section id="ventures" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Ventures</h2>
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
            {companies.length} active &amp; founded
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
          {companies.map((company, idx) => (
            <div
              key={company.name}
              className={`flex flex-col justify-between p-5 ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[14.5px] font-semibold text-[var(--foreground)]">
                    {company.name}
                  </h3>
                  <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                    Since {company.since}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] font-medium text-[#FE5100]">
                  {company.role} · {company.kind}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                  {company.blurb}
                </p>
              </div>

              {company.url && (
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--foreground)]/80 hover:underline hover:underline-offset-2"
                >
                  <span>{company.url.replace("https://", "")}</span>
                  <span>↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Operating Principles (01..06) */}
      <section id="principles" className="section-band scroll-mt-16">
        <div className="section-header-bar">
          <h2 className="section-heading">Operating Principles</h2>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {principles.map((p, idx) => (
            <div
              key={p.title}
              className="flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:gap-6"
            >
              <div className="flex w-48 shrink-0 items-baseline gap-2.5">
                <span className="font-mono text-[11px] font-semibold text-[#FE5100]">
                  0{idx + 1}
                </span>
                <h3 className="text-[13.5px] font-semibold text-[var(--foreground)]">
                  {p.title}
                </h3>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="section-band scroll-mt-16">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Experience</h2>
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
            2018 — Present
          </span>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {experience.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14px] font-semibold text-[var(--foreground)]">
                    {item.company}
                  </h3>
                  {item.current && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#4AB765]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4AB765]">
                      <span className="size-1.5 rounded-full bg-[#4AB765]" />
                      Active
                    </span>
                  )}
                </div>
                <p className="font-mono text-[11.5px] text-[#269CEF]">
                  {item.role}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                  {item.detail}
                </p>
              </div>

              <span className="shrink-0 font-mono text-[11px] text-[var(--muted-foreground)] sm:pt-0.5">
                {item.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="section-band blueprint-bg scroll-mt-16">
        <div className="section-header-bar bg-[var(--background)]">
          <h2 className="section-heading">What I Do</h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
          {capabilities.map((cap, idx) => (
            <div
              key={cap.index}
              className={`bg-[var(--background)]/92 p-5 ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""}`}
            >
              <p className="font-mono text-[11px] font-semibold text-[#FE5100]">
                {cap.index}
              </p>
              <h3 className="mt-1 text-[14px] font-semibold text-[var(--foreground)]">
                {cap.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                {cap.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sign-off bar */}
      <section className="section-band flex flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-[18px] font-bold tracking-tight text-[var(--foreground)]">
            Let&apos;s build something that compounds.
          </p>
          <p className="mt-1 text-[12.5px] text-[var(--muted-foreground)]">
            Explore{" "}
            <Link href="/work" className="font-medium text-[#FE5100] hover:underline">
              case studies
            </Link>
            , inspect code on{" "}
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#269CEF] hover:underline"
            >
              github.com/thekalamwala
            </a>
            , or{" "}
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#4AB765] hover:underline"
            >
              grab a slot
            </a>
            .
          </p>
        </div>
        <ShubhamSignature className="h-11 w-28 text-[var(--muted-foreground)]" />
      </section>
    </>
  );
}
