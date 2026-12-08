"use client";

import Link from "next/link";
import { useState } from "react";

export type GridItem = {
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  icon: "x" | "youtube" | "essay" | "book" | "award" | "search" | "target" | "pen" | "chart" | "spark";
};

function GridTileIcon({ icon }: { icon: GridItem["icon"] }) {
  switch (icon) {
    case "x":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-3.5 text-[var(--foreground)]" aria-hidden>
          <path d="M11.6 8.8 17 2.5h-1.3l-4.7 5.5L7.3 2.5H3l5.7 8.3L3 17.5h1.3l5-5.8 4 5.8h4.3l-6-8.7Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-3.5 text-[var(--foreground)]" aria-hidden>
          <path d="M17.2 6.3a2 2 0 0 0-1.4-1.4C14.5 4.5 10 4.5 10 4.5s-4.5 0-5.8.4a2 2 0 0 0-1.4 1.4C2.4 7.6 2.4 10 2.4 10s0 2.4.4 3.7a2 2 0 0 0 1.4 1.4c1.3.4 5.8.4 5.8.4s4.5 0 5.8-.4a2 2 0 0 0 1.4-1.4c.4-1.3.4-3.7.4-3.7s0-2.4-.4-3.7ZM8.5 12.3V7.7L12.5 10l-4 2.3Z" />
        </svg>
      );
    case "award":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[#FFCC1C]" aria-hidden>
          <circle cx="10" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="m7.5 12-.8 5.2L10 15.6l3.3 1.6-.8-5.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[#FE5100]" aria-hidden>
          <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="1" fill="currentColor" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[#269CEF]" aria-hidden>
          <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.6" />
          <path d="m13 13 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "pen":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[#FF4D93]" aria-hidden>
          <path d="m13.8 3.5 2.7 2.7-9.3 9.3-3.5.8.8-3.5 9.3-9.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[#4AB765]" aria-hidden>
          <path d="M4 15V9.5M8.5 15V6M13 15v-4M16.5 15V4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[#FFCC1C]" aria-hidden>
          <path d="m10 2.5 1.8 5.2L17 9.5l-5.2 1.8L10 16.5l-1.8-5.2L3 9.5l5.2-1.8L10 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[var(--foreground)]" aria-hidden>
          <path d="M4 4.5h5a2 2 0 0 1 2 2v9.5a1.5 1.5 0 0 0-1.5-1.5H4v-10Zm12 0h-5a2 2 0 0 0-2 2v9.5a1.5 1.5 0 0 1 1.5-1.5H16v-10Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-3.5 text-[var(--foreground)]" aria-hidden>
          <rect x="4" y="3" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 7.5h6M7 10.5h6M7 13.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ExpandableGrid({
  id,
  heading,
  items,
  initialCount = 4,
  expandLabel,
}: {
  id: string;
  heading: string;
  items: GridItem[];
  initialCount?: number;
  expandLabel: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initialCount);

  return (
    <section id={id} className="section-band scroll-mt-16">
      <div className="section-header-bar">
        <h2 className="section-heading">{heading}</h2>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
        {visible.map((item, idx) => {
          const borderClasses = `${idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""} ${
            idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""
          }`;

          const content = (
            <>
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)]">
                  <GridTileIcon icon={item.icon} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                    {item.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--muted-foreground)]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <span
                className="ml-2 shrink-0 font-mono text-xs text-[var(--muted-foreground)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--foreground)]"
                aria-hidden
              >
                ↗
              </span>
            </>
          );

          return item.external ? (
            <a
              key={`${item.title}-${idx}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[var(--muted)]/35 ${borderClasses}`}
            >
              {content}
            </a>
          ) : (
            <Link
              key={`${item.title}-${idx}`}
              href={item.href}
              className={`group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[var(--muted)]/35 ${borderClasses}`}
            >
              {content}
            </Link>
          );
        })}
      </div>

      {items.length > initialCount && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full items-center justify-center gap-1.5 border-t border-[var(--border)] py-3 text-[12px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)]/35 hover:text-[var(--foreground)]"
        >
          <span>{expanded ? "Show less" : expandLabel}</span>
          <span className="font-mono text-[11px]" aria-hidden>
            {expanded ? "↑" : "↓"}
          </span>
        </button>
      )}
    </section>
  );
}
