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
import { COOL_TINT, WARM_TINT, warmNow } from "@/lib/torch/warm-now";

const emptySubscribe = () => () => {};
const MEETICULOUS_URL = "https://meeticulous.com/welcome";

function DiyaIcon({ tint, active }: { tint: string; active: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden>
      <path
        d="M10 2.2C12 5.4 13.1 7.6 10 11C6.9 7.6 8 5.4 10 2.2Z"
        fill={active ? tint : "currentColor"}
      />
      <path
        d="M4.2 13.5Q10 10.5 15.8 13.5Q10 17.5 4.2 13.5Z"
        fill={active ? "#FE5100" : "currentColor"}
        opacity={active ? 1 : 0.78}
      />
    </svg>
  );
}

/** Meeticulous icon badge linking to meeticulous.com/welcome */
function MeeticulousIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <rect
        x="2.5"
        y="3.5"
        width="15"
        height="14"
        rx="3.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.5 2v2.8M13.5 2v2.8M2.5 8h15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="m7.2 12.6 1.8 1.8 3.8-3.8"
        stroke="#FE5100"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const LEFT_NAV_ITEMS = [
  { id: "home", label: "Home", href: "/", icon: "home" },
  { id: "work", label: "Work", href: "/work", icon: "work" },
  { id: "case-studies", label: "Case Studies", href: "/#case-studies", icon: "spark" },
  { id: "github", label: "GitHub", href: site.githubUrl, icon: "github", external: true },
  { id: "testimonials", label: "Testimonials", href: "/testimonials", icon: "quote" },
  { id: "bookshelf", label: "Bookshelf", href: "/#bookshelf", icon: "book" },
  { id: "logos", label: "My Logos", href: "/logos", icon: "grid" },
  { id: "about", label: "About", href: "/about", icon: "user" },
] as const;

function NavIcon({ kind }: { kind: (typeof LEFT_NAV_ITEMS)[number]["icon"] }) {
  switch (kind) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "work":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <path d="m12 3 2.1 6.2L20.5 11.5l-6.4 2.3L12 20l-2.1-6.2-6.4-2.3 6.4-2.3L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-[20px]" aria-hidden>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.72 1.22 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 10 2Z"
          />
        </svg>
      );
    case "quote":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <path d="M5 6.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5V5Zm14 0h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6V5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
          <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export function XHomeProfileHero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(site.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1600);
  };

  return (
    <section id="top" className="border-b border-[var(--border)] bg-[var(--background)]">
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
            {/* Brand palette subtle horizon glow */}
            <div
              className="pointer-events-none absolute -right-12 -top-16 size-64 rounded-full bg-[#FE5100]/16 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-20 left-1/3 size-56 rounded-full bg-[#269CEF]/14 blur-3xl"
              aria-hidden
            />

            {/* Left editorial tagline */}
            <div className="relative z-10 max-w-md pb-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FE5100]">
                Element 95 · {site.alias}
              </p>
              <p className="mt-1.5 text-[22px] font-bold leading-tight tracking-[-0.025em] text-[var(--foreground)] sm:text-[26px]">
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
            className="relative z-10 -mt-14 block size-28 shrink-0 overflow-hidden rounded-full border-4 border-[var(--background)] bg-[#0F1111] shadow-md transition-transform hover:scale-[1.02] sm:-mt-16 sm:size-32"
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
              className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card-subtle)] text-[var(--foreground)] transition-colors hover:border-[#FE5100]/60 hover:bg-[var(--card)]"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="size-4" aria-hidden>
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.72 1.22 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 10 2Z"
                />
              </svg>
            </a>

            <Link
              href="/logos"
              title="Element 95 · My Logos"
              aria-label="Open Brand Marks"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card-subtle)] font-mono text-[11px] font-bold text-[#FE5100] transition-colors hover:border-[#FE5100] hover:bg-[var(--card)]"
            >
              95
            </Link>
          </div>
        </div>

        {/* Name & Handle */}
        <div className="mt-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[21px] font-bold leading-tight tracking-[-0.025em] text-[var(--foreground)]">
              {profile.displayName}
            </h1>
            <span className="font-mono text-[11px] font-bold text-[var(--muted-foreground)]">
              {profile.countryTag}
            </span>
            <span
              title="Verified Founder & Marketer"
              className="inline-flex size-5 items-center justify-center rounded-full bg-[#4AB765]/15 text-[#4AB765]"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="size-3.5" aria-hidden>
                <path d="M8 1.5l1.6 1 1.9-.2.9 1.7 1.7.9-.2 1.9 1 1.6-1 1.6.2 1.9-1.7.9-.9 1.7-1.9-.2-1.6 1-1.6-1-1.9.2-.9-1.7-1.7-.9.2-1.9-1-1.6 1-1.6-.2-1.9 1.7-.9.9-1.7 1.9.2L8 1.5Zm2.8 5.2a.7.7 0 0 0-1-.98L7.25 8.3l-1.05-1a.7.7 0 1 0-.98 1l1.55 1.5a.7.7 0 0 0 .99 0l3.04-3.1Z" />
              </svg>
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
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <rect x="2" y="4.5" width="12" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.3" />
              <path d="M5.5 4.5V3.4A1.2 1.2 0 0 1 6.7 2.2h2.6a1.2 1.2 0 0 1 1.2 1.2v1.1" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            <span>{profile.role}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <path d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="8" cy="6.5" r="1.4" fill="currentColor" />
            </svg>
            <span>{profile.location}</span>
          </span>

          <a
            href={profile.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#269CEF] hover:underline"
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <path d="M6.8 9.2 9.2 6.8M5.5 11.8l-1.3 1.3a2.4 2.4 0 1 1-3.4-3.4l1.3-1.3m8.4-2.9 1.3-1.3a2.4 2.4 0 1 1 3.4 3.4l-1.3 1.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <span>{profile.link.label}</span>
          </a>

          <span className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <rect x="2.2" y="3.2" width="11.6" height="10.6" rx="1.8" stroke="currentColor" strokeWidth="1.3" />
              <path d="M5 1.8v2.4M11 1.8v2.4M2.2 6.5h11.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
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
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent text-[13px] font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--card-subtle)]"
          >
            <span>{copiedEmail ? "Email copied ✓" : "Message"}</span>
          </button>

          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[var(--foreground)] text-[13px] font-semibold text-[var(--background)] transition-colors hover:bg-[#FE5100] hover:text-white"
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
              className="mb-3 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-[var(--card-subtle)] xl:ml-1"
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
                const baseClass = `group inline-flex h-11 items-center gap-3.5 rounded-full px-3 text-[15px] transition-colors hover:bg-[var(--card-subtle)] ${
                  active
                    ? "bg-[var(--card-subtle)] font-bold text-[var(--foreground)]"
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
                className="inline-flex h-11 items-center gap-3.5 rounded-full px-3 text-[15px] font-medium text-[var(--foreground)]/75 transition-colors hover:bg-[var(--card-subtle)] hover:text-[var(--foreground)]"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" aria-hidden>
                  <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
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
                className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--foreground)] text-[14px] font-bold text-[var(--background)] transition-colors hover:bg-[#FE5100] hover:text-white xl:h-11 xl:w-full"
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
              className={`inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border)] px-2.5 text-xs font-medium transition-all xl:w-full ${
                isTorch
                  ? "relative z-[10000] bg-black text-white"
                  : "bg-[var(--card-subtle)] text-[var(--muted-foreground)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
              }`}
            >
              {!mounted ? (
                <span className="size-4 opacity-0" />
              ) : theme === "torch" ? (
                <DiyaIcon tint={flameTint} active />
              ) : theme === "dark" ? (
                <DiyaIcon tint={flameTint} active={false} />
              ) : (
                <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden>
                  <path d="M15.8 11.7A6.2 6.2 0 0 1 8.3 4.2a6.2 6.2 0 1 0 7.5 7.5Z" fill="currentColor" />
                </svg>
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
      <div className="min-w-0 flex-1 border-x border-[var(--border)] bg-[var(--background)] lg:max-w-[680px]">
        {/* Sticky Center Top Bar: My Logo + My Name + Meeticulous Icon -> meeticulous.com/welcome */}
        <header
          className={`sticky top-0 flex h-[54px] items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--background)]/88 px-4 backdrop-blur-xl sm:px-5 ${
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
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--card-subtle)] text-[var(--foreground)] transition-colors hover:border-[#FE5100] hover:bg-[#FE5100]/10"
            >
              <MeeticulousIcon className="size-4" />
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href="/work"
              className="rounded-full px-2.5 py-1 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--card-subtle)] hover:text-[var(--foreground)] md:hidden"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="rounded-full px-2.5 py-1 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--card-subtle)] hover:text-[var(--foreground)] md:hidden"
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
              <svg viewBox="0 0 20 20" fill="none" className="size-3.5" aria-hidden>
                <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m13.2 13.2 3.3 3.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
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
                <svg viewBox="0 0 20 20" fill="none" className="size-3.5" aria-hidden>
                  <path d="M15.8 11.7A6.2 6.2 0 0 1 8.3 4.2a6.2 6.2 0 1 0 7.5 7.5Z" fill="currentColor" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <main id="main" className="flex flex-col gap-y-5">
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
            className="flex h-10 w-full items-center justify-between rounded-full border border-[var(--border)] bg-[var(--card-subtle)] px-4 text-left text-[12.5px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
          >
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="none" className="size-3.5" aria-hidden>
                <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m13.2 13.2 3.3 3.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              <span>Search</span>
            </span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          {/* Card 1: Current Projects */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-subtle)] p-4">
            <h2 className="text-[15px] font-bold tracking-tight text-[var(--foreground)]">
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
                        className="inline-flex h-7 shrink-0 items-center rounded-full bg-[var(--foreground)] px-3 text-[11.5px] font-semibold text-[var(--background)] transition-colors hover:bg-[#FE5100] hover:text-white"
                      >
                        Visit
                      </a>
                    ) : (
                      <Link
                        href="/about#ventures"
                        className="inline-flex h-7 shrink-0 items-center rounded-full border border-[var(--border-strong)] px-3 text-[11.5px] font-semibold text-[var(--foreground)] transition-colors hover:border-[#FE5100] hover:text-[#FE5100]"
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
              className="mt-3.5 inline-block text-[12px] font-medium text-[#269CEF] hover:underline"
            >
              Show more
            </Link>
          </div>

          {/* Card 2: Recent Updates */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-subtle)] p-4">
            <h2 className="text-[15px] font-bold tracking-tight text-[var(--foreground)]">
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
                      <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[#FE5100]">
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
