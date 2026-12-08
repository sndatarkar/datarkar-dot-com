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
  site,
  ventureTiles,
} from "@/lib/content";
import { DiyaSticker, StickerIcon, type StickerIconName } from "@/components/sticker-icons";
import { COOL_TINT, WARM_TINT, warmNow } from "@/lib/torch/warm-now";

const emptySubscribe = () => () => {};
const MEETICULOUS_URL = "https://meeticulous.com/welcome";

function DiyaIcon({ tint, active }: { tint: string; active: boolean }) {
  return <DiyaSticker tint={tint} active={active} className="size-[18px]" />;
}

/** Meeticulous icon badge linking to meeticulous.com/welcome */
function MeeticulousIcon({ className = "size-4" }: { className?: string }) {
  return <StickerIcon name="calendar-check" className={className} />;
}

const LEFT_NAV_ITEMS = [
  { id: "home", label: "Home", href: "/", icon: "home" },
  { id: "work", label: "Work", href: "/work", icon: "work" },
  { id: "case-studies", label: "Case Studies", href: "/#case-studies", icon: "spark" },
  { id: "github", label: "GitHub", href: site.githubUrl, icon: "github", external: true },
  { id: "testimonials", label: "Testimonials", href: "/testimonials", icon: "quote" },
  { id: "games", label: "Games", href: "/games", icon: "games" },
  { id: "bookshelf", label: "Bookshelf", href: "/#bookshelf", icon: "book" },
  { id: "logos", label: "My Logos", href: "/logos", icon: "grid" },
  { id: "about", label: "About", href: "/about", icon: "user" },
] as const;

const NAV_STICKERS = {
  home: "home",
  work: "folder",
  spark: "layers",
  github: "github",
  quote: "quote",
  games: "gamepad",
  book: "book",
  grid: "grid",
  user: "heart",
} as const satisfies Record<(typeof LEFT_NAV_ITEMS)[number]["icon"], StickerIconName>;

function NavIcon({ kind }: { kind: (typeof LEFT_NAV_ITEMS)[number]["icon"] }) {
  return (
    <StickerIcon
      name={NAV_STICKERS[kind]}
      className="size-[22px] transition-transform duration-150 group-hover:-rotate-6 group-hover:scale-110"
    />
  );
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
      {/* Cover Banner (adapts cleanly to White default & Dark/Torch modes) */}
      <div className="relative h-[180px] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--card-subtle)] sm:h-[205px]">
        {profile.coverImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={profile.coverImage}
            alt="Cover"
            className="size-full object-cover"
          />
        ) : (
          <div className="relative flex size-full items-center justify-between overflow-hidden px-6">
            {/* Architectural dot matrix */}
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "radial-gradient(circle, var(--gutter-dot) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
              aria-hidden
            />

            {/* Left editorial tagline */}
            <div className="relative z-10 max-w-md pb-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FE5100]">
                Element 95 · {site.alias}
              </p>
              <p className="font-display mt-1.5 text-[26px] leading-tight text-[var(--foreground)] sm:text-[32px]">
                {site.tagline}
              </p>
            </div>

            {/* Right: Real handwritten signature adapting to black/white */}
            <div className="relative z-10 hidden self-end pb-4 text-[var(--foreground)]/70 sm:block">
              <ShubhamSignature className="h-11 w-36" />
            </div>
          </div>
        )}
      </div>

      {/* Avatar Row + Right Quick Actions */}
      <div className="px-4 pb-5 sm:px-5">
        <div className="flex items-end justify-between gap-3">
          {/* Overlapping Circular Profile Photo */}
          <Link
            href="/about"
            title="Shubham Datarkar — About"
            className="relative z-10 -mt-14 block size-28 shrink-0 overflow-hidden rounded-full border-4 border-[var(--paper)] bg-[#0F1111] outline outline-[1.5px] outline-[var(--ink)] transition-transform hover:-translate-x-px hover:-translate-y-px sm:-mt-16 sm:size-32"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.jpg"
              alt="Shubham Datarkar"
              className="size-full object-cover object-top"
            />
          </Link>

          {/* Top-right compact icon actions */}
          <div className="flex items-center gap-2 pt-3">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub — github.com/thekalamwala"
              aria-label="Open GitHub"
              className="nav-tile size-9 text-[var(--foreground)]"
            >
              <StickerIcon name="github" className="size-5" />
            </a>

            <Link
              href="/logos"
              title="Element 95 · My Logos"
              aria-label="Open Brand Marks"
              className="nav-tile size-9 font-mono text-[11px] font-bold text-[var(--foreground)]"
            >
              95
            </Link>
          </div>
        </div>

        {/* Name & Handle */}
        <div className="mt-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-[30px] leading-none text-[var(--foreground)]">
              {profile.displayName}
            </h1>
            <span className="font-mono text-[11px] font-bold text-[var(--muted-foreground)]">
              {profile.countryTag}
            </span>
            <span
              title="Verified Founder & Marketer"
              className="inline-flex size-5 items-center justify-center"
            >
              <StickerIcon name="verified" className="size-[18px]" />
            </span>
            <span className="inline-flex h-5 items-center gap-1.5 rounded-full bg-[#4AB765]/15 px-2 text-[10.5px] font-medium text-[#4AB765]">
              <span className="size-1.5 rounded-full bg-[#4AB765]" aria-hidden />
              {site.availability}
            </span>
          </div>

          <p className="mt-0.5 font-mono text-[12.5px] text-[var(--muted-foreground)]">
            {profile.handle}
          </p>
        </div>

        {/* Bio */}
        <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--foreground)]/92">
          {profile.bio}
        </p>

        {/* Inline Metadata Strip */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <StickerIcon name="briefcase" className="size-3.5" />
            <span>{profile.role}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <StickerIcon name="pin" className="size-3.5" />
            <span>{profile.location}</span>
          </span>

          <a
            href={profile.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--foreground)] underline decoration-[var(--ink)] decoration-[1.5px] underline-offset-2"
          >
            <StickerIcon name="link" className="size-3.5" />
            <span>{profile.link.label}</span>
          </a>

          <span className="inline-flex items-center gap-1.5">
            <StickerIcon name="calendar" className="size-3.5" />
            <span>{profile.since}</span>
          </span>
        </div>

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

        <p className="mt-2.5 text-[11.5px] text-[var(--muted-foreground)]">
          Worked with{" "}
          <span className="text-[var(--foreground)]/80">
            {profile.trustedCompanies.join(", ")}
          </span>{" "}
          and 30+ founders &amp; teams
        </p>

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

  const isDarkSurface = mounted && (theme === "dark" || theme === "torch");
  const isTorch = mounted && theme === "torch";
  const flameTint = mounted ? (warmNow() ? WARM_TINT : COOL_TINT) : WARM_TINT;

  const nextLabel =
    theme === "light"
      ? "Switch to Dark mode"
      : theme === "dark"
        ? "Switch to Diya Lamp mode"
        : "Switch to Light mode";

  const isNavActive = (id: string) => {
    if (id === "home") return pathname === "/";
    if (id === "work") return pathname === "/work" || pathname.startsWith("/work/");
    if (id === "testimonials") return pathname === "/testimonials";
    if (id === "games") return pathname === "/games" || pathname.startsWith("/games/");
    if (id === "logos") return pathname === "/logos";
    if (id === "about") return pathname === "/about";
    return false;
  };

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  isDarkSurface
                    ? "/logos/sd-micro-dark.png"
                    : "/logos/sd-primary-light.png"
                }
                alt="Sd '95"
                className="size-7 object-contain"
              />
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
                  : "bg-[var(--paper)] text-[var(--muted-foreground)] hover:-translate-x-px hover:-translate-y-px hover:text-[var(--foreground)]"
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
      <div className="min-w-0 flex-1 lg:max-w-[680px]">
        {/* Sticky Center Top Bar: My Logo + My Name + Meeticulous Icon -> meeticulous.com/welcome */}
        <header
          className={`sticky top-0 flex h-[54px] items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--background)] px-4 sm:px-5 ${
            isTorch ? "z-[10000]" : "z-40"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/"
              aria-label={`${site.name} — Home`}
              className="inline-flex min-w-0 items-center transition-opacity hover:opacity-85"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  isDarkSurface
                    ? "/logos/sd-wordmark-dark.png"
                    : "/logos/sd-wordmark-light.png"
                }
                alt="Sd '95 — Shubham Datarkar"
                className="h-[26px] w-auto max-w-[180px] object-contain sm:h-[28px] sm:max-w-none"
              />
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
            <Link
              href="/work"
              className="rounded-full px-2.5 py-1 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] md:hidden"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="rounded-full px-2.5 py-1 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] md:hidden"
            >
              About
            </Link>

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
              {companies.slice(0, 3).map((co, i) => {
                const tile = ventureTiles[i] ?? ventureTiles[0];
                return (
                  <li
                    key={co.name}
                    className="flex items-center justify-between gap-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{ backgroundColor: tile.bg, color: tile.fg }}
                        className="flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold"
                        aria-hidden
                      >
                        {tile.short}
                      </span>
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
              {recentUpdates.map((item) => {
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
