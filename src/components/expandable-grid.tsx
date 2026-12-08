"use client";

import Link from "next/link";
import { useState } from "react";
import { StickerIcon } from "@/components/sticker-icons";

export type GridItem = {
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  icon: "x" | "youtube" | "essay" | "book" | "award" | "search" | "target" | "pen" | "chart" | "spark";
};

function GridTileIcon({ icon }: { icon: GridItem["icon"] }) {
  return <StickerIcon name={icon} className="size-5" />;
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
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)]">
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
              className={`group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[var(--accent)] ${borderClasses}`}
            >
              {content}
            </a>
          ) : (
            <Link
              key={`${item.title}-${idx}`}
              href={item.href}
              className={`group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[var(--accent)] ${borderClasses}`}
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
          className="flex w-full items-center justify-center gap-1.5 border-t border-[var(--border)] py-3 text-[12px] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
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
