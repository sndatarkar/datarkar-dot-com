"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { LEFT_NAV_ITEMS, NavIcon, isNavActiveFor } from "@/components/nav-items";
import { DiyaSticker, StickerIcon, type StickerIconName } from "@/components/sticker-icons";
import { useTheme } from "@/components/theme-provider";
import { profile, site } from "@/lib/content";
import { COOL_TINT, WARM_TINT, warmNow } from "@/lib/torch/warm-now";

/*
 * Phone-only app chrome (< md), modelled on the X mobile app layout:
 * top bar (avatar → drawer, logo, theme), slide-in drawer with every menu
 * item, bottom tab bar, and a floating primary action above it.
 * The desktop rails take over from md up.
 */

const emptySubscribe = () => () => {};

const TABS: { id: string; label: string; href?: string; icon: StickerIconName }[] = [
  { id: "home", label: "Home", href: "/", icon: "home" },
  { id: "work", label: "Work", href: "/work", icon: "folder" },
  { id: "search", label: "Search", icon: "search" },
  { id: "games", label: "Games", href: "/games", icon: "gamepad" },
  { id: "about", label: "About", href: "/about", icon: "heart" },
];

/** Hide the top bar while scrolling down, bring it back on any scroll up (X-style). */
function useHideOnScrollDown() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return hidden;
}

function ThemeButton({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const tint = mounted && warmNow() ? WARM_TINT : COOL_TINT;
  const label = theme === "light" ? "Dark mode" : theme === "dark" ? "Diya Lamp mode" : "Light mode";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-torch-relight
      aria-label={`Switch to ${label}`}
      className={`nav-tile size-9 ${className}`}
    >
      {!mounted ? null : theme === "light" ? (
        <StickerIcon name="moon" className="size-[18px]" />
      ) : (
        <DiyaSticker tint={tint} active={theme === "torch"} className="size-[18px]" />
      )}
    </button>
  );
}

export function MobileChrome() {
  const pathname = usePathname();
  const { theme, openCommandPalette } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isDark = mounted && theme !== "light";
  const hidden = useHideOnScrollDown();
  const drawerRef = useRef<HTMLDialogElement>(null);

  const openDrawer = () => drawerRef.current?.showModal();
  const closeDrawer = () => drawerRef.current?.close();

  // Close the drawer when a route change lands (covers links + back button).
  useEffect(() => {
    drawerRef.current?.close();
  }, [pathname]);

  return (
    <>
      {/* Top bar */}
      <div
        className={`sticky top-0 z-40 border-b pt-[env(safe-area-inset-top,0px)] border-[var(--border)] bg-[var(--background)] transition-transform duration-200 ease-out md:hidden ${
          hidden ? "-translate-y-full" : ""
        }`}
      >
        <div className="grid h-[53px] grid-cols-[1fr_auto_1fr] items-center px-4">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="size-8 justify-self-start overflow-hidden rounded-full border-[1.5px] border-[var(--ink)] bg-[#0F1111]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.jpg" alt="" className="size-full object-cover object-top" />
          </button>

          <Link href="/" aria-label={`${site.name} — Home`} className="inline-flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={isDark ? "/logos/sd-micro-dark.png" : "/logos/sd-primary-light.png"}
              alt="Sd '95"
              className="size-7 object-contain"
            />
          </Link>

          <ThemeButton className="justify-self-end" />
        </div>
      </div>

      {/* Drawer: native <dialog> gives Esc, focus trap and top-layer stacking for free */}
      <dialog
        ref={drawerRef}
        aria-label="Menu"
        className="pn-drawer md:hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDrawer();
        }}
      >
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
          <div className="flex items-start justify-between">
            <Link
              href="/about"
              onClick={closeDrawer}
              className="block size-11 overflow-hidden rounded-full border-[1.5px] border-[var(--ink)] bg-[#0F1111]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.jpg" alt="About Shubham Datarkar" className="size-full object-cover object-top" />
            </Link>
            <button type="button" onClick={closeDrawer} aria-label="Close menu" className="nav-tile size-9">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-4" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <p className="font-display mt-3 text-[24px] leading-none">{profile.displayName}</p>
          <p className="mt-1 font-mono text-[12px] text-[var(--muted-foreground)]">{profile.handle}</p>
          <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1 text-[12.5px]">
            {profile.stats.slice(0, 2).map((s) => (
              <span key={s.label}>
                <strong className="font-semibold">{s.value}</strong>{" "}
                <span className="text-[var(--muted-foreground)]">{s.label}</span>
              </span>
            ))}
          </div>

          <nav aria-label="Menu" className="mt-5 flex flex-col gap-1 border-t border-[var(--border)] pt-4">
            {LEFT_NAV_ITEMS.map((item) => {
              const active = isNavActiveFor(pathname, item.id);
              const cls = `pn-nav-item flex h-12 items-center gap-4 rounded-full px-3 text-[18px] ${
                active ? "pn-nav-active font-semibold" : "font-medium"
              }`;
              const inner = (
                <>
                  <NavIcon kind={item.icon} />
                  {item.label}
                </>
              );
              return "external" in item && item.external ? (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" onClick={closeDrawer} className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={item.id} href={item.href} onClick={closeDrawer} className={cls} aria-current={active ? "page" : undefined}>
                  {inner}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 border-t border-[var(--border)] pt-4">
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="pn-btn-primary h-11 text-[14px]">
              Book a call ↗
            </a>
            <div className="flex items-center justify-between text-[13px] text-[var(--muted-foreground)]">
              <span>Theme · {mounted ? (theme === "torch" ? "Diya Lamp" : theme === "dark" ? "Dark" : "Light") : ""}</span>
              <ThemeButton />
            </div>
          </div>
        </div>
      </dialog>

      {/* Floating primary action, above the tab bar */}
      <a
        href={site.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book a call"
        className="pn-fab pn-stack fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] right-4 z-40 size-14 md:hidden"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden>
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5" />
        </svg>
      </a>

      {/* Bottom tab bar */}
      <nav
        aria-label="Tabs"
        className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-[var(--ink)] bg-[var(--background)] pb-[env(safe-area-inset-bottom,0px)] md:hidden"
      >
        <ul className="grid h-14 grid-cols-5">
          {TABS.map((tab) => {
            const active = tab.href ? isNavActiveFor(pathname, tab.id) : false;
            const icon = (
              <span className={`pn-nav-item inline-flex h-9 w-14 items-center justify-center rounded-full ${active ? "pn-nav-active" : ""}`}>
                <StickerIcon name={tab.icon} className="size-6" />
              </span>
            );
            return (
              <li key={tab.id} className="flex">
                {tab.href ? (
                  <Link
                    href={tab.href}
                    aria-label={tab.label}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      // Tapping the active tab scrolls to top, like a native tab bar.
                      if (active) window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="tab-target flex flex-1 items-center justify-center"
                  >
                    {icon}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-label={tab.label}
                    onClick={openCommandPalette}
                    className="tab-target flex flex-1 items-center justify-center"
                  >
                    {icon}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
