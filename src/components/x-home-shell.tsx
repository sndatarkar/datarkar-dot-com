"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { ShubhamSignature } from "@/components/stickers";
import { useTheme } from "@/components/theme-provider";
import {
  companies,
  profile,
  recentUpdates,
  socials,
  site,
} from "@/lib/content";
import { DiyaSticker, SdMark, StickerIcon } from "@/components/sticker-icons";
import { COOL_TINT, WARM_TINT, warmNow } from "@/lib/torch/warm-now";
import { LEFT_NAV_ITEMS, NavIcon, isNavActiveFor } from "@/components/nav-items";
import { MobileChrome } from "@/components/mobile-chrome";
import { CoverSlider } from "@/components/cover-slider";

const emptySubscribe = () => () => {};
const MEETICULOUS_URL = "https://meeticulous.com/welcome";

function DiyaIcon({ tint, active }: { tint: string; active: boolean }) {
  return <DiyaSticker tint={tint} active={active} className="size-[18px]" />;
}

/** Meeticulous icon badge linking to meeticulous.com/welcome */
function MeeticulousIcon({ className = "size-4" }: { className?: string }) {
  return <StickerIcon name="meeticulous" className={className} />;
}

export function XHomeProfileHero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(site.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1600);
  };

  return (
    <section id="top" className="section-band pn-stack mt-3">
      {/* Cover: colour-morphing highlights slider */}
      <div className="relative h-[168px] w-full overflow-hidden border-b-[1.5px] border-[var(--ink)] bg-[var(--card-subtle)] sm:h-[156px]">
        {profile.coverImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={profile.coverImage} alt="Cover" className="size-full object-cover" />
        ) : (
          <CoverSlider />
        )}
      </div>

      <div className="px-4 pb-5 sm:px-5">
        <Link
          href="/about"
          title="Shubham Datarkar — About"
          className="relative z-10 -mt-12 block size-24 overflow-hidden rounded-full border-4 border-[var(--paper)] bg-[#0F1111] outline outline-[1.5px] outline-[var(--ink)] transition-transform hover:scale-[1.009] sm:size-28"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.jpg" alt="Shubham Datarkar" className="size-full object-cover object-top" />
        </Link>

        <div className="mt-3 flex items-center gap-1.5">
          <h1 className="font-display text-[30px] leading-none text-[var(--foreground)]">
            {profile.displayName}
          </h1>
          <StickerIcon name="verified" className="size-[18px]" />
        </div>
        <p className="mt-1 text-[12.5px] text-[var(--muted-foreground)]">
          {profile.role} · {profile.location}
        </p>

        <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--foreground)]/92">
          {profile.bio}
        </p>

        {/* Numbers Row */}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px]">
          {profile.stats.map((item) => (
            <span key={item.label} className="inline-flex items-baseline gap-1">
              <strong className="font-bold text-[var(--foreground)]">
                {item.value}
              </strong>
              <span className="text-[var(--muted-foreground)]">{item.label}</span>
            </span>
          ))}
        </div>

        {/* Dual Pill Action Row */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="pn-btn-secondary h-10 text-[13px]"
          >
            <span>{copiedEmail ? "Email copied ✓" : "Message"}</span>
          </button>

          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pn-btn-primary h-10 text-[13px]"
          >
            <span>Book a call</span>
            <span className="font-mono text-[11px]" aria-hidden>
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function XHomeShell({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme, openCommandPalette } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isTorch = mounted && theme === "torch";
  const flameTint = mounted ? (warmNow() ? WARM_TINT : COOL_TINT) : WARM_TINT;

  const nextLabel =
    theme === "light"
      ? "Switch to Dark mode"
      : theme === "dark"
        ? "Switch to Diya Lamp mode"
        : "Switch to Light mode";

  const isNavActive = (id: string) => isNavActiveFor(pathname, id);

  return (
    <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1260px] justify-center px-0 sm:px-2 lg:px-4">
      {/* LEFT SIDEBAR MENU (Site-wide sticky rail) */}
      <aside className="hidden shrink-0 md:flex md:w-[72px] xl:w-[235px]">
        <div className="sticky top-0 flex h-dvh w-full flex-col justify-between px-2 py-4 xl:px-3">
          <div>
            {/* Brand mark */}
            <Link
              href="/"
              aria-label={`${site.name} — Home`}
              className="mb-3 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-[var(--accent)] xl:ml-1"
            >
              <SdMark className="size-8" />
            </Link>

            {/* Vertical Menu */}
            <nav aria-label="Primary menu" className="flex flex-col items-center gap-1 xl:items-stretch">
              {LEFT_NAV_ITEMS.map((item) => {
                const active = isNavActive(item.id);
                const baseClass = `pn-nav-item group inline-flex h-11 items-center gap-3.5 rounded-full px-3 text-[15px] ${
                  active
                    ? "pn-nav-active font-semibold text-[var(--foreground)]"
                    : "font-medium text-[var(--foreground)]/75 hover:text-[var(--foreground)]"
                }`;

                const inner = (
                  <>
                    <NavIcon kind={item.icon} />
                    <span className="hidden xl:inline">{item.label}</span>
                  </>
                );

                return "external" in item && item.external ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    className={baseClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    title={item.label}
                    className={baseClass}
                  >
                    {inner}
                  </Link>
                );
              })}

              {/* Search ⌘K trigger */}
              <button
                type="button"
                onClick={openCommandPalette}
                title="Search (⌘K)"
                className="pn-nav-item inline-flex h-11 items-center gap-3.5 rounded-full px-3 text-[15px] font-medium text-[var(--foreground)]/75 hover:text-[var(--foreground)]"
              >
                <StickerIcon name="search" className="size-[22px]" />
                <span className="hidden xl:inline">Search</span>
              </button>
            </nav>

            {/* Bottom Primary Pill CTA */}
            <div className="mt-4 flex justify-center xl:block">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Book a call"
                className="pn-btn-primary size-11 text-[14px] xl:h-11 xl:w-full"
              >
                <span className="xl:hidden">↗</span>
                <span className="hidden xl:inline">Book a call</span>
              </a>
            </div>
          </div>

          {/* Left rail bottom: Diya Lamp Theme toggle */}
          <div className="flex flex-col items-center gap-2 xl:items-start xl:px-2">
            <button
              type="button"
              onClick={toggleTheme}
              data-torch-relight
              aria-label={mounted ? nextLabel : "Toggle theme"}
              title={mounted ? `${nextLabel} (Light · Dark · Diya Lamp)` : "Toggle theme"}
              style={
                isTorch
                  ? {
                      borderColor: flameTint,
                      boxShadow: `0 0 14px -1px ${flameTint}`,
                    }
                  : undefined
              }
              className={`inline-flex h-9 items-center gap-2 rounded-full border-[1.5px] border-[var(--ink)] px-2.5 text-xs font-medium transition-transform duration-[120ms] ease-out xl:w-full ${
                isTorch
                  ? "relative z-[10000] bg-black text-white"
                  : "bg-[var(--paper)] text-[var(--muted-foreground)] hover:scale-[1.009] hover:text-[var(--foreground)]"
              }`}
            >
              {!mounted ? (
                <span className="size-4 opacity-0" />
              ) : theme === "torch" ? (
                <DiyaIcon tint={flameTint} active />
              ) : theme === "dark" ? (
                <DiyaIcon tint={flameTint} active={false} />
              ) : (
                <StickerIcon name="moon" className="size-[18px]" />
              )}
              <span className="hidden truncate xl:inline">
                {!mounted
                  ? "Theme"
                  : theme === "torch"
                    ? "Diya Lamp"
                    : theme === "dark"
                      ? "Dark mode"
                      : "Light mode"}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* CENTER COLUMN (Unified across all pages) */}
      <div className="min-w-0 flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0 lg:max-w-[680px]">
        <MobileChrome />
        {/* Sticky Center Top Bar: My Logo + My Name + Meeticulous Icon -> meeticulous.com/welcome */}
        <header
          className={`sticky top-0 hidden h-[54px] items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--background)] px-4 sm:px-5 md:flex ${
            isTorch ? "z-[10000]" : "z-40"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/"
              aria-label={`${site.name} — Home`}
              className="inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
            >
              {/* Logo lives in the left rail only (X-style); header shows the name */}
              <span className="text-[16px] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                {site.name}
              </span>
            </Link>

            {/* Icon next to Logo & Name -> meeticulous.com/welcome */}
            <a
              href={MEETICULOUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Meeticulous — meeticulous.com/welcome"
              aria-label="Open Meeticulous (meeticulous.com/welcome)"
              className="nav-tile size-7 shrink-0 rounded-[var(--radius-btn)] text-[var(--foreground)]"
            >
              <MeeticulousIcon className="size-4" />
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search (Ctrl+K)"
              title="Search (⌘K)"
              className="nav-tile text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <StickerIcon name="search" className="size-4" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              data-torch-relight
              aria-label={mounted ? nextLabel : "Toggle theme"}
              title={mounted ? nextLabel : "Toggle theme"}
              style={
                isTorch
                  ? {
                      borderColor: flameTint,
                      boxShadow: `0 0 14px -1px ${flameTint}`,
                    }
                  : undefined
              }
              className={`nav-tile transition-all ${
                isTorch
                  ? "relative z-[10000] bg-black text-white"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {!mounted ? (
                <span className="size-3.5 opacity-0" />
              ) : theme === "torch" ? (
                <DiyaIcon tint={flameTint} active />
              ) : theme === "dark" ? (
                <DiyaIcon tint={flameTint} active={false} />
              ) : (
                <StickerIcon name="moon" className="size-[18px]" />
              )}
            </button>
          </div>
        </header>

        <main id="main" className="flex flex-col gap-y-4 pb-4">
          {children}
        </main>

        {footer}
      </div>

      {/* RIGHT SIDEBAR RAIL: Search + Current Projects + Recent Updates (Site-wide) */}
      <aside className="hidden w-[305px] shrink-0 lg:block xl:w-[325px]">
        <div className="sticky top-0 flex h-dvh flex-col gap-4 overflow-y-auto px-4 py-3 no-scrollbar">
          {/* Search Bar Trigger */}
          <button
            type="button"
            onClick={openCommandPalette}
            className="pn-input flex h-10 w-full items-center justify-between px-4 text-left text-[12.5px] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            <span className="inline-flex items-center gap-2">
              <StickerIcon name="search" className="size-4" />
              <span>Search</span>
            </span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--paper)] px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          {/* Card 1: Current Projects */}
          <div className="pn-card mx-0 p-4">
            <h2 className="font-display text-[20px] leading-tight text-[var(--foreground)]">
              Current projects
            </h2>

            <ul className="mt-3.5 space-y-3">
              {companies.slice(0, 3).map((co) => {
                return (
                  <li
                    key={co.name}
                    className="flex items-center justify-between gap-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <StickerIcon name={co.icon} className="size-9" />
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-[13px] font-semibold text-[var(--foreground)]">
                          {co.name}
                        </p>
                        <p className="truncate font-mono text-[10.5px] text-[var(--muted-foreground)]">
                          {co.role}
                        </p>
                      </div>
                    </div>

                    {co.url ? (
                      <a
                        href={co.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pn-btn-primary h-7 shrink-0 px-3 text-[11.5px]"
                      >
                        Visit
                      </a>
                    ) : (
                      <Link
                        href="/about#ventures"
                        className="pn-btn-secondary h-7 shrink-0 px-3 text-[11.5px]"
                      >
                        View
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link
              href="/work"
              className="mt-3.5 inline-block text-[12px] font-medium text-[var(--foreground)] underline decoration-[var(--ink)] decoration-[1.5px] underline-offset-2"
            >
              Show more
            </Link>
          </div>

          {/* Card 2: Recent Updates */}
          <div className="pn-card mx-0 p-4">
            <h2 className="font-display text-[20px] leading-tight text-[var(--foreground)]">
              Recent updates
            </h2>

            <ul className="mt-3 space-y-3">
              {recentUpdates.slice(0, 3).map((item) => {
                const body = (
                  <>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-[var(--muted-foreground)]">
                        {item.category}
                      </p>
                      <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:underline group-hover:underline-offset-2">
                        {item.title}
                      </p>
                    </div>
                    <span
                      className="shrink-0 font-mono text-[11px] text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]"
                      aria-hidden
                    >
                      ↗
                    </span>
                  </>
                );

                return (
                  <li key={item.title}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-2"
                      >
                        {body}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group flex items-start justify-between gap-2"
                      >
                        {body}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Socials live here, not in the left nav (left nav = site pages only) */}
          <div className="pn-card mx-0 p-4">
            <h2 className="font-display text-[20px] leading-tight text-[var(--foreground)]">
              Find me
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  title={`${s.label} · ${s.handle}`}
                  aria-label={s.label}
                  className="nav-tile size-9 rounded-[var(--radius-btn)]"
                >
                  <StickerIcon name={s.id === "email" ? "mail" : s.id} className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quiet Signature & Footer Links */}
          <div className="flex items-center justify-between px-2 pt-1 text-[var(--muted-foreground)]">
            <ShubhamSignature className="h-8 w-24 text-[var(--foreground)]/70" />
            <div className="flex items-center gap-2.5 font-mono text-[10px]">
              <Link href="/logos" className="hover:text-[var(--foreground)]">
                Logos
              </Link>
              <span>·</span>
              <Link href="/about" className="hover:text-[var(--foreground)]">
                About
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
